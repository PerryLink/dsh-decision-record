# Decision Record Market Listing (English)

## Positioning

`dsh-decision-record` is a deterministic Architecture Decision Record (ADR) extractor for **DeepSeek Harness (DSH 0.3/0.4.x)**. While timelines capture what happened, `dsh-decision-record` captures why—turning a live session or exported JSONL/text file into a reproducible ADR draft with zero LLM calls.

## Core Capabilities

- **Deterministic Bilingual Cue Extraction**: Scans user and assistant messages using English and Chinese decision cues (`decided`, `adopt`, `决定`, `采用`, `权衡`) to extract decisions, context, alternatives, and consequences reproducibly.
- **Nygard & MADR Templates**: Outputs standard `nygard` sections by default or switches to `madr` via `--template madr` / `"template": "madr"`, in either Markdown or JSON.
- **Runtime Tool + CLI**: Ships the `decision_record` runtime tool (reading `exec.agent.session.deriveMessages()`) and the `dsh-decision-record` CLI (`session` JSONL and `text` modes).
- **Traceable Verbatim Evidence**: Links every extracted decision back to original message excerpts for human review and editing (pairs with `dsh-adr-check` for structural ADR linting).

## Why Decision Record

- **Zero Network, Zero LLM Calls, Zero Runtime Dependencies**: The runtime tool reads in-memory session messages only; the CLI writes to disk only when `--out` is explicitly passed.

## Install & Configuration

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

No plugin-level configuration keys are required; see [configuration.md](configuration.md) for tool parameters and CLI flags.

## Compatibility & License

- **DSH**: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (compatible with `0.4.1-alpha.1` default PTC mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **License**: Apache-2.0 (see [LICENSE](../LICENSE))
