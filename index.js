/**
 * dsh-decision-record — generate an architecture decision record from a session.
 *
 * The official timeline records what happened; this tool records why. It reads
 * the current session's derived messages, extracts decision candidates with
 * deterministic rules, and returns Markdown or JSON. It never writes a file
 * unless the caller asks for `out`.
 */
import { extractDecisions, formatRecord, messagesFromSession, recordFromMessages } from './lib/record.mjs'

export const name = 'dsh-decision-record'
export const inject = ['tools']

const OUTPUT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['ok'],
  properties: {
    ok: { type: 'boolean' },
    count: { type: 'integer' },
    markdown: { type: 'string' },
    record: { type: 'object' },
    error: { type: 'string' },
  },
}

/** Leak-free abort signal combiner (avoids `AbortSignal.any` listener leaks on long-lived fibers). */
function withScopedAbort(signals, fn) {
  const active = signals.filter(Boolean)
  if (active.length === 0) return fn(undefined)
  if (active.length === 1) return fn(active[0])
  const controller = new AbortController()
  const onAbort = (src) => () => {
    if (!controller.signal.aborted) controller.abort(src.reason)
  }
  const cleanups = []
  for (const s of active) {
    if (s.aborted) {
      controller.abort(s.reason)
      break
    }
    const handler = onAbort(s)
    s.addEventListener('abort', handler, { once: true })
    cleanups.push(() => s.removeEventListener('abort', handler))
  }
  const cleanup = () => {
    for (const off of cleanups) off()
  }
  return Promise.resolve().then(() => fn(controller.signal)).finally(cleanup)
}

function makeTool(fiber) {
  const fiberSignal = fiber?.signal
  return {
    name: 'decision_record',
    description: 'Extract deterministic architecture decision records (ADR) from session messages (Markdown or JSON; no model call).',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        title: { type: 'string', description: 'Record title; defaults to the session id.' },
        format: { type: 'string', enum: ['markdown', 'json'], description: 'Output format.' },
        template: { type: 'string', enum: ['nygard', 'madr'], description: 'ADR template.' },
        maxDecisions: { type: 'integer', description: 'Maximum decisions to emit (default 20).' },
      },
    },
    output: {
      schema: OUTPUT_SCHEMA,
      render(_args, value) {
        if (!value.ok) return [{ type: 'text', text: `decision_record failed: ${value.error}` }]
        return [{ type: 'text', text: value.markdown ?? `${value.count} decisions` }]
      },
    },
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      return withScopedAbort([exec?.signal, fiberSignal], async (signal) => {
        try {
          signal?.throwIfAborted()
          const session = exec?.agent?.session
          if (!session) throw new Error('decision_record must run inside an agent session')
          const messages = messagesFromSession(session)
          const record = recordFromMessages(messages, {
            title: typeof args.title === 'string' && args.title.trim() ? args.title.trim() : `Session ${session.id ?? 'unknown'}`,
            maxDecisions: Number.isInteger(args.maxDecisions) ? args.maxDecisions : 20,
          })
          return {
            ok: true,
            count: record.decisions.length,
            ...(args.format === 'json' ? { record } : { markdown: formatRecord(record, args.template === 'madr' ? 'madr' : 'nygard') }),
          }
        } catch (error) {
          return { ok: false, error: String(error?.message ?? error) }
        }
      })
    },
  }
}

export function apply(ctx) {
  const fiber = ctx?.fiber
  if (fiber?.isDisposed === true || fiber?.isLive === false || fiber?.signal?.aborted) return
  ctx.effect(() => ctx.tools.register(makeTool(fiber)), 'dsh-decision-record: decision_record tool')
}

export { extractDecisions, formatRecord, messagesFromSession, recordFromMessages }
