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

function makeTool(fiberSignal) {
  return {
    name: 'decision_record',
    description: [
      'Generate an architecture decision record from the current session (dsh-decision-record).',
      '',
      'Scans user and assistant messages for decision cues (决定/采用/放弃/取舍/choose/instead of),',
      'and returns decisions with context, alternatives, consequences and message evidence.',
      'Deterministic; no model call. Returns Markdown by default, or JSON with format=json.',
    ].join('\n'),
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
      try {
        const signal = exec?.signal && fiberSignal ? AbortSignal.any([exec.signal, fiberSignal]) : (exec?.signal ?? fiberSignal)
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
    },
  }
}

export function apply(ctx) {
  const fiberSignal = ctx?.fiber?.signal
  if (fiberSignal?.aborted) return
  ctx.effect(() => ctx.tools.register(makeTool(fiberSignal)), 'dsh-decision-record: decision_record tool')
}

export { extractDecisions, formatRecord, messagesFromSession, recordFromMessages }
