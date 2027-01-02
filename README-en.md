# dsh-decision-record

[简体中文](README.md) | **English** | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Deterministic Architecture Decision Record (ADR) extractor for **DeepSeek Harness (DSH 0.3/0.4.x)**. With zero LLM calls and zero runtime dependencies, it scans live sessions or exported JSONL/text files using bilingual cues to extract decisions, context, alternatives, consequences, and verbatim message evidence in `nygard` or `madr` format.

## Installation

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **Compatibility**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (compatible with `0.4.1-alpha.1` default PTC mode), Node.js `^24.22.3 || >=26.13.1`.
- **Ecosystem Pairing**: Produces editable ADR drafts for engineers; pair with `dsh-adr-check` for structural ADR linting.

## Tools & CLI

This plugin provides 1 runtime tool and 1 CLI (no standalone Web UI):

| Component | Entrypoint | Purpose |
| --- | --- | --- |
| Runtime Tool | `decision_record` | Extracts an ADR draft directly from the active session (`format`, `maxDecisions`, `template`). |
| CLI Session Mode | `dsh-decision-record session <file.jsonl>` | Parses exported `user/message` and `assistant/message` JSONL sessions into an ADR draft. |
| CLI Text Mode | `dsh-decision-record text <notes.md> --json` | Extracts decisions from a plain text or Markdown note and outputs JSON or Markdown. |

## Typical Workflow

1. **In-Session Extraction**: Call `decision_record` with `"template": "madr"` to draft an MADR document backed by verbatim evidence.
2. **Offline CLI Scan**: Run `dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"` on exported logs.
3. **Human Review**: Verify each extracted decision against its cited message excerpt before committing to your ADR archive.

## Configuration

Mounted via `cordis.patch.yml` with no extra plugin configuration keys required. See [docs/configuration.md](docs/configuration.md) for tool arguments, CLI flags, and bilingual cue lists.

## Security & Privacy

- **Zero Network & Zero LLM Calls**: The runtime tool `decision_record` reads in-memory session messages only, with zero disk I/O and zero outbound network calls.
- **Explicit CLI Writes**: The CLI writes to disk only when `--out` is explicitly passed and never touches host `plugin:timeline` or session logs.

## Documentation & License

- Chinese Market Listing: [docs/MARKET-zh.md](docs/MARKET-zh.md) · English Market Listing: [docs/MARKET-en.md](docs/MARKET-en.md)
- Configuration & Cue Lists: [docs/configuration.md](docs/configuration.md) · Compatibility: [docs/compatibility.md](docs/compatibility.md)
- Screenshot Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- License: Apache-2.0 (see [LICENSE](LICENSE))
