# dsh-decision-record

Last verified on DeepSeek Harness `dsh-v0.3.0-alpha.1` (2026-12-12).

[![DSH compatibility](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/PerryLink/dsh-plugin-ci/main/compatibility/badge.json)](https://github.com/PerryLink/dsh-plugin-ci/blob/main/compatibility/README.md)

> **Status:** npm publication is pending. Install from GitHub:
> `dsh plugin add github:PerryLink/dsh-decision-record`.

![dsh-decision-record ADR preview](docs/preview.svg)

Turn a session into an **architecture decision record** — the "why" that the
timeline does not keep.

DSH's timeline records what happened. This tool scans user and assistant
messages for decision cues, then emits a Markdown ADR with:

- the decision sentence;
- context (constraints / problem);
- alternatives that were considered;
- consequences and risks;
- the message that evidenced it.

It is deterministic — no model call — so the same session produces the same
record.

## CLI

```sh
dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"
dsh-decision-record text notes.md --json
dsh-decision-record session session.jsonl --template madr
```

`--template madr` switches to MADR section names; the default `nygard` output
stays unchanged. The runtime tool accepts `"template": "madr"`.

The session input is JSONL with `user/message` / `assistant/message` events
(the DSH session export format). `text` treats the whole file as one message.

## Runtime tool

The bundle registers `decision_record`:

```json
{ "format": "markdown", "maxDecisions": 20 }
```

It reads `exec.agent.session.deriveMessages()`; no file access, no network.

## Cues

English: `decided`, `choose/chose`, `adopt`, `switch to`, `instead of`,
`trade-off`, `we will`, `rejected`, `abandoned`.

Chinese: `决定`, `选择`, `采用`, `改用`, `放弃`, `取舍`, `权衡`, `方案`,
`替代`, `不采用`, `拍板`.

Alternatives and consequences use a second, smaller cue set. False positives
are expected: the output is a **draft** for a human to edit, not a verdict.

## Boundary

- It does not read DSH's `plugin:timeline` records or write to the Session log.
- It does not write files unless the CLI is given `--out`.
- It does not replace `dsh-adr-check`; that tool checks an ADR's structure,
  this one generates the first draft.

## License

MIT
