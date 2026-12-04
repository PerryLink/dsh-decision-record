const DECISION_CUES = [
  /\b(?:decided|choose|chose|adopt(?:ed)?|switch(?:ed)? to|instead of|we will|we won't|rejected|abandoned)\b/i,
  /决定|选择|采用|改用|放弃|取舍|权衡|方案|替代|不采用|定为|拍板/,
]
const ALTERNATIVE_CUES = [/\binstead of\b/i, /\balternative(?:s)?\b/i, /而不是|替代|备选|放弃|没有选|没有采用/]
const CONSEQUENCE_CUES = [/\b(?:because|so that|consequence|risk|cost|trade-?off|therefore|as a result)\b/i, /因为|所以|代价|风险|后果|因此|导致/]
const CONTEXT_CUES = [/\b(?:context|constraint|requirement|problem|issue)\b/i, /背景|约束|需求|问题|现状/]

function textOf(message) {
  if (typeof message === 'string') return message
  if (typeof message?.content === 'string') return message.content
  if (Array.isArray(message?.content)) {
    return message.content
      .map((block) => (typeof block === 'string' ? block : typeof block?.text === 'string' ? block.text : ''))
      .filter(Boolean)
      .join('\n')
  }
  if (typeof message?.text === 'string') return message.text
  return ''
}

/** Normalize a DSH session's derived messages into `{ role, text, index }`. */
export function messagesFromSession(session) {
  const messages = typeof session?.deriveMessages === 'function' ? session.deriveMessages() : session?.messages ?? []
  return (messages ?? [])
    .map((message, index) => ({ role: message?.role ?? 'unknown', text: textOf(message), index }))
    .filter((message) => message.text.trim() !== '')
}

/** Split text into sentences, preserving Chinese punctuation. */
export function sentences(text) {
  return String(text)
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?。！？])\s+|(?<=[。！？])/u)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length >= 8)
}

function matches(sentence, cues) {
  return cues.some((cue) => cue.test(sentence))
}

/** Extract decision candidates from plain text with deterministic cue rules. */
export function extractDecisions(text, options = {}) {
  const max = options.maxDecisions ?? 20
  const list = options.sentences ?? sentences(text)
  const decisions = []
  for (let index = 0; index < list.length; index += 1) {
    const sentence = list[index]
    if (!matches(sentence, DECISION_CUES)) continue
    const before = list.slice(Math.max(0, index - 2), index)
    const after = list.slice(index + 1, index + 3)
    const alternatives = [sentence, ...before, ...after].filter((candidate) => matches(candidate, ALTERNATIVE_CUES))
    const consequences = [...after, ...before].filter((candidate) => matches(candidate, CONSEQUENCE_CUES))
    const context = before.filter((candidate) => matches(candidate, CONTEXT_CUES))
    decisions.push({
      decision: sentence,
      context: context.join(' ') || before.join(' '),
      alternatives: [...new Set(alternatives)],
      consequences: [...new Set(consequences)],
      evidence: options.evidence ?? null,
    })
    if (decisions.length >= max) break
  }
  return decisions
}

/** Build a record from normalized messages. */
export function recordFromMessages(messages, options = {}) {
  const decisions = []
  for (const message of messages) {
    const found = extractDecisions(message.text, {
      maxDecisions: Math.max(1, (options.maxDecisions ?? 20) - decisions.length),
      evidence: { role: message.role, index: message.index },
    })
    decisions.push(...found)
    if (decisions.length >= (options.maxDecisions ?? 20)) break
  }
  return {
    title: options.title ?? 'Decision record',
    generatedAt: new Date().toISOString(),
    decisions: decisions.slice(0, options.maxDecisions ?? 20),
  }
}

/** Render a record as Markdown. `template` is `nygard` (default) or `madr`. */
export function formatRecord(record, template = 'nygard') {
  if (template === 'madr') return formatMadr(record)
  const lines = [`# ${record.title}`, '', `Generated: ${record.generatedAt}`, '']
  if (record.decisions.length === 0) {
    lines.push('No decision candidates found. Add a sentence with a decision cue (决定/采用/放弃/choose/instead of) or write the record manually.')
    return lines.join('\n')
  }
  record.decisions.forEach((decision, index) => {
    lines.push(`## D${index + 1}`, '')
    lines.push(`- **Status:** proposed`)
    lines.push(`- **Decision:** ${decision.decision}`)
    if (decision.context) lines.push(`- **Context:** ${decision.context}`)
    if (decision.alternatives.length > 0) lines.push(`- **Alternatives:** ${decision.alternatives.join(' / ')}`)
    if (decision.consequences.length > 0) lines.push(`- **Consequences:** ${decision.consequences.join(' / ')}`)
    if (decision.evidence) lines.push(`- **Evidence:** ${decision.evidence.role} message #${decision.evidence.index}`)
    lines.push('')
  })
  return lines.join('\n')
}

/** Render a record using the MADR section names. */
function formatMadr(record) {
  const lines = [`# ${record.title}`, '', `- Date: ${record.generatedAt}`, '']
  if (record.decisions.length === 0) {
    lines.push('## Context and Problem Statement', '', 'No decision candidates found. Add a decision cue or write the record manually.')
    return lines.join('\n')
  }
  record.decisions.forEach((decision, index) => {
    lines.push(`## D${index + 1}`, '')
    lines.push('- Status: proposed', '')
    lines.push('### Context and Problem Statement', '', decision.context || decision.decision, '')
    if (decision.alternatives.length > 0) {
      lines.push('### Considered Options', '')
      for (const alternative of decision.alternatives) lines.push(`- ${alternative}`)
      lines.push('')
    }
    lines.push('### Decision Outcome', '', decision.decision, '')
    if (decision.consequences.length > 0) {
      lines.push('### Consequences', '')
      for (const consequence of decision.consequences) lines.push(`- ${consequence}`)
      lines.push('')
    }
    if (decision.evidence) lines.push(`Evidence: ${decision.evidence.role} message #${decision.evidence.index}`, '')
  })
  return lines.join('\n')
}

/** Parse a JSONL session export into normalized messages. */
export function messagesFromJsonl(text) {
  const messages = []
  const lines = String(text).split(/\r?\n/).filter(Boolean)
  for (const [index, line] of lines.entries()) {
    let event
    try {
      event = JSON.parse(line)
    } catch {
      continue
    }
    const type = event.type ?? event.event?.type ?? ''
    if (!/user\/message|assistant\/message/.test(type)) continue
    const data = event.data ?? event.event?.data ?? event
    const content = data.content ?? data.message?.content ?? data.text ?? data.stream
    const textValue = textOf({ content })
    if (textValue.trim()) messages.push({ role: type.startsWith('user') ? 'user' : 'assistant', text: textValue, index })
  }
  return messages
}
