# dsh-decision-record

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | **Deutsch** | [Русский](README-ru.md)

Deterministischer Extraktor für Architecture Decision Records (ADR) unter **DeepSeek Harness (DSH 0.3/0.4.x)**. Ohne LLM-Aufrufe und ohne Laufzeitabhängigkeiten extrahiert er aus aktiven Sitzungen oder exportierten JSONL-/Textdateien Entscheidungen, Kontext, Alternativen, Folgen und Original-Nachrichtenbelege im `nygard`- oder `madr`-Format.

## Installation

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **Kompatibilität**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (kompatibel mit dem Standard-PTC-Modus von `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`.
- **Ökosystem**: Erstellt editierbare ADR-Entwürfe; zur Strukturprüfung mit `dsh-adr-check` kombinierbar.

## Werkzeuge & CLI

Dieses Plugin bietet 1 Laufzeitwerkzeug und 1 CLI (ohne eigene Web UI):

| Komponente | Einstiegspunkt | Zweck |
| --- | --- | --- |
| Laufzeitwerkzeug | `decision_record` | Extrahiert einen ADR-Entwurf aus der laufenden Sitzung (`format`, `maxDecisions`, `template`). |
| CLI-Sitzungsmodus | `dsh-decision-record session <file.jsonl>` | Parst exportierte JSONL-Sitzungen und erzeugt einen ADR-Entwurf. |
| CLI-Textmodus | `dsh-decision-record text <notes.md> --json` | Extrahiert Entscheidungen aus Notiztexten als JSON oder Markdown. |

## Typischer Ablauf

1. **Extraktion in der Sitzung**: `decision_record` mit `"template": "madr"` aufrufen, um einen belegten MADR-Entwurf zu erhalten.
2. **Offline-CLI-Scan**: `dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"` ausführen.
3. **Menschliche Prüfung**: Extrahierte Punkte anhand der Originalzitate prüfen und finalisieren.

## Konfiguration

Wird über `cordis.patch.yml` eingebunden und benötigt keine zusätzlichen Konfigurationsschlüssel. Details siehe [docs/configuration.md](docs/configuration.md).

## Sicherheit & Datenschutz

- **Kein Netzwerk & keine LLM-Aufrufe**: `decision_record` liest ausschließlich die Sitzungsnachrichten im Arbeitsspeicher ohne Datei- oder Netzwerkzugriff.
- **Explizite CLI-Ausgabe**: Die CLI schreibt nur dann auf die Festplatte, wenn `--out` explizit angegeben wird.

## Dokumentation & Lizenz

- Chinesische Marktbeschreibung: [docs/MARKET-zh.md](docs/MARKET-zh.md) · Englische Marktbeschreibung: [docs/MARKET-en.md](docs/MARKET-en.md)
- Konfiguration: [docs/configuration.md](docs/configuration.md) · Kompatibilität: [docs/compatibility.md](docs/compatibility.md)
- Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Lizenz: Apache-2.0 (siehe [LICENSE](LICENSE))
