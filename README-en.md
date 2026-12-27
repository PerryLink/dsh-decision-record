# dsh-decision-record

[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) | English

**Deterministically turn a DeepSeek Harness session into an architecture decision record (ADR) draft: extracts decisions, context, alternatives, consequences, and evidencing messages with zero model calls.**

![dsh-decision-record installed plugin card in DeepSeek Harness Web UI](docs/assets/dsh-decision-record-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **739** (2026-12-19 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-decision-record); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Overview

DeepSeek Harness timelines record *what* happened; `dsh-decision-record` captures *why*. It scans user and assistant messages using deterministic English and Chinese decision cues to produce a Markdown or JSON ADR draft (supporting both `nygard` and `madr` templates) with reproducible output and zero model calls.

> **Publication status**: npm release is pending; install from GitHub via `dsh plugin --profile <name> add github:PerryLink/dsh-decision-record`.

## Quick Start

1. Install from GitHub:

```sh
dsh plugin --profile <profile> add github:PerryLink/dsh-decision-record
```

2. Verify registration or run the CLI on an exported session JSONL:

```sh
# macOS / Linux
dsh --profile <profile> --dump-config | grep dsh-decision-record
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-decision-record
dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"
```

3. Call the `decision_record` tool inside any DSH session to draft an ADR. To uninstall, run `dsh plugin --profile <profile> remove dsh-decision-record`.

## Core Capabilities

- **Deterministic cue extraction**: Scans messages for English and Chinese decision cues without calling an LLM, guaranteeing identical output for identical sessions.
- **Nygard & MADR templates**: Defaults to Nygard sections and supports `--template madr` (CLI) or `"template": "madr"` (tool).
- **Runtime tool & standalone CLI**: Registers the `decision_record` tool for live sessions and ships the `dsh-decision-record` CLI for exported JSONL sessions and plain text notes.
- **Evidence traceability**: Attaches the originating message as evidence for each extracted decision.

## How It Works

The runtime tool reads `exec.agent.session.deriveMessages()`, detects decision sentences via English (`decided`, `choose/chose`, `adopt`, `switch to`, `trade-off`, `rejected`) and Chinese (`决定`, `采用`, `改用`, `放弃`, `权衡`, `拍板`) cues, gathers surrounding alternatives and consequences via secondary cue sets, and renders a Markdown or JSON draft.

## Commands, Tools & UI

| Component | Entrypoint | Purpose |
|---|---|---|
| Runtime tool | `decision_record` | Extracts an ADR draft from the active session (`format`, `maxDecisions`, `template`) |
| CLI session mode | `dsh-decision-record session <file.jsonl>` | Scans DSH session JSONL exports (`user/message`, `assistant/message`) |
| CLI text mode | `dsh-decision-record text <notes.md> --json` | Treats a plain text file as one message and emits JSON |

## Configuration

No Cordis config keys are required. See [docs/configuration.md](docs/configuration.md) for tool parameters, CLI flags, and cue lists.

```yaml
- insert:
    - id: dsh-decision-record
      name: dsh-decision-record
```

## Security Boundaries, Permissions & Known Limitations

- **Zero network & zero model calls**: The runtime tool reads only in-memory session messages with no filesystem writes or network requests.
- **Explicit CLI writes**: The CLI writes files only when `--out` is passed and never modifies `plugin:timeline` or session logs.
- **Draft output**: Rule-based cues can yield false positives; treat output as a human-editable first draft rather than a final verdict.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (zero runtime dependencies)

## Extensions & Advanced Usage

Generate MADR drafts during handoffs with `dsh-decision-record session session.jsonl --template madr --out docs/adr/0001.md` and pair with `dsh-adr-check` to validate ADR structure before committing.

## FAQ

- **Does generating an ADR consume model tokens?**
  No. Extraction is purely deterministic and makes zero LLM calls.
- **Does it work on Chinese sessions?**
  Yes. Built-in cues cover both English and Chinese decision phrasing.
- **How does this relate to `dsh-adr-check`?**
  `dsh-decision-record` drafts ADRs from sessions; `dsh-adr-check` validates the structure of existing ADRs.

## Ecosystem & Interoperability

Part of the PerryLink DeepSeek Harness plugin family for session handoff and engineering governance. See the full 99-plugin catalog in [docs/family.md](docs/family.md).

## Development & License

- Local verification: `pnpm test` (`node --test tests/*.test.mjs`)
- License: Apache-2.0 (see [LICENSE](LICENSE))

<!-- automd:footer -->
© PerryLink · Apache-2.0 · [GitHub](https://github.com/PerryLink/dsh-decision-record)
<!-- /automd:footer -->
