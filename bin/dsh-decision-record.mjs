#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs'
import { formatRecord, messagesFromJsonl, recordFromMessages } from '../lib/record.mjs'

function usage() {
  return `Usage:
  dsh-decision-record session <session.jsonl> [--title T] [--out FILE] [--json]
  dsh-decision-record text <input.md> [--title T] [--json]
  Add [--template madr] for MADR section names.
`
}

function main() {
  const args = process.argv.slice(2)
  const command = args.shift()
  if (!command || command === '--help' || command === '-h') {
    console.log(usage())
    process.exit(command ? 0 : 1)
  }
  const options = {}
  const positional = []
  while (args.length) {
    const value = args.shift()
    if (value === '--title') options.title = args.shift()
    else if (value === '--out') options.out = args.shift()
    else if (value === '--json') options.json = true
    else if (value === '--template') options.template = args.shift()
    else if (value === '--help' || value === '-h') options.help = true
    else if (value.startsWith('--')) throw new Error(`unknown option: ${value}`)
    else positional.push(value)
  }
  if (options.help) {
    console.log(usage())
    return
  }
  const input = positional[0]
  if (!input) throw new Error(`${command} needs an input file`)
  const text = readFileSync(input, 'utf8')
  const messages = command === 'session'
    ? messagesFromJsonl(text)
    : [{ role: 'user', text, index: 0 }]
  const record = recordFromMessages(messages, { title: options.title ?? input })
  const output = options.json ? JSON.stringify(record, null, 2) : formatRecord(record, options.template === 'madr' ? 'madr' : 'nygard')
  if (options.out) writeFileSync(options.out, `${output}\n`)
  else console.log(output)
}

try {
  main()
} catch (error) {
  console.error(`dsh-decision-record: ${error.message}`)
  process.exit(2)
}
