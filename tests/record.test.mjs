import assert from 'node:assert/strict'
import test from 'node:test'
import { extractDecisions, formatRecord, messagesFromJsonl, recordFromMessages } from '../lib/record.mjs'

test('extractDecisions finds a decision and context', () => {
  const text = 'The constraint is a single-process host. We decided to adopt Cordis instead of a custom loader. The trade-off is a smaller API.'
  const decisions = extractDecisions(text)
  assert.equal(decisions.length, 1)
  assert.match(decisions[0].decision, /decided to adopt/)
  assert.match(decisions[0].alternatives.join(' '), /instead of/)
  assert.match(decisions[0].consequences.join(' '), /trade-off/)
})

test('extractDecisions handles Chinese cues', () => {
  const decisions = extractDecisions('背景是单进程。我们决定采用 Cordis，放弃自研加载器。代价是 API 更小。')
  assert.equal(decisions.length, 1)
  assert.match(decisions[0].decision, /决定采用/)
})

test('recordFromMessages carries role and message index evidence', () => {
  const record = recordFromMessages([
    { role: 'user', text: 'We need a loader.', index: 0 },
    { role: 'assistant', text: 'We chose Cordis instead of a custom loader because it is reversible.', index: 1 },
  ])
  assert.equal(record.decisions.length, 1)
  assert.deepEqual(record.decisions[0].evidence, { role: 'assistant', index: 1 })
})

test('formatRecord emits an ADR-shaped markdown document', () => {
  const record = recordFromMessages([{ role: 'user', text: 'We decided to use SQLite instead of JSONL because it is queryable.', index: 0 }])
  const markdown = formatRecord(record)
  assert.match(markdown, /## D1/)
  assert.match(markdown, /Status:\*\* proposed/)
  assert.match(markdown, /Alternatives/)
})

test('formatRecord supports the MADR template', () => {
  const record = recordFromMessages([{ role: 'user', text: 'We decided to use SQLite instead of JSONL because it is queryable.', index: 0 }])
  const markdown = formatRecord(record, 'madr')
  assert.match(markdown, /## D1/)
  assert.match(markdown, /### Context and Problem Statement/)
  assert.match(markdown, /### Considered Options/)
  assert.match(markdown, /### Decision Outcome/)
})

test('messagesFromJsonl reads DSH event rows', () => {
  const jsonl = [
    JSON.stringify({ type: 'user/message', data: { content: 'We need a loader.' } }),
    JSON.stringify({ type: 'assistant/message', data: { content: 'We chose Cordis instead of a custom loader.' } }),
  ].join('\n')
  const messages = messagesFromJsonl(jsonl)
  assert.equal(messages.length, 2)
  assert.equal(messages[1].role, 'assistant')
})
