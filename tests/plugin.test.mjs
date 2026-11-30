import assert from 'node:assert/strict'
import test from 'node:test'
import { apply } from '../index.js'

test('decision_record reads the agent session and returns markdown', async () => {
  let tool
  const ctx = { tools: { register(value) { tool = value; return () => {} } }, effect(fn) { fn() } }
  apply(ctx)
  const session = {
    id: 's1',
    deriveMessages() {
      return [
        { role: 'user', content: 'The constraint is a single process.' },
        { role: 'assistant', content: [{ type: 'text', text: 'We decided to adopt Cordis instead of a custom loader because it is reversible.' }] },
      ]
    },
  }
  const result = await tool.execute({}, { agent: { session } })
  assert.equal(result.ok, true)
  assert.equal(result.count, 1)
  assert.match(result.markdown, /adopt Cordis/)
})
