# dsh-decision-record

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | **Français** | [Deutsch](README-de.md) | [Русский](README-ru.md)

Extracteur déterministe d'Architecture Decision Records (ADR) pour **DeepSeek Harness (DSH 0.3/0.4.x)**. Sans appel LLM ni dépendance d'exécution, il analyse une session active ou un fichier JSONL/texte via des indices bilingues pour extraire décisions, contexte, alternatives, conséquences et preuves verbatim aux formats `nygard` ou `madr`.

## Installation

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **Compatibilité** : DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (compatible avec le mode PTC par défaut de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`.
- **Écosystème** : Produit des brouillons ADR éditables ; associez-le à `dsh-adr-check` pour la vérification structurelle.

## Outils et CLI

Ce plugin fournit 1 outil runtime et 1 CLI (sans Web UI dédiée) :

| Composant | Point d'entrée | Rôle |
| --- | --- | --- |
| Outil runtime | `decision_record` | Extrait un brouillon ADR depuis la session en cours (`format`, `maxDecisions`, `template`). |
| CLI mode session | `dsh-decision-record session <file.jsonl>` | Analyse une session JSONL exportée et produit un brouillon ADR. |
| CLI mode texte | `dsh-decision-record text <notes.md> --json` | Extrait les décisions d'une note texte en JSON ou Markdown. |

## Utilisation typique

1. **Extraction en session** : Appelez `decision_record` avec `"template": "madr"` pour obtenir un brouillon MADR sourcé.
2. **Analyse CLI hors ligne** : Lancez `dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"`.
3. **Relecture humaine** : Vérifiez chaque décision face aux extraits originaux avant archivage.

## Configuration

Monté via `cordis.patch.yml` sans aucune clé de configuration supplémentaire. Détails dans [docs/configuration.md](docs/configuration.md).

## Sécurité et confidentialité

- **Zéro réseau et zéro appel LLM** : `decision_record` lit uniquement les messages en mémoire de la session active, sans accès disque ni réseau.
- **Écriture CLI explicite** : Le CLI n'écrit sur disque que si `--out` est explicitement fourni.

## Documentation et licence

- Fiche marché en chinois : [docs/MARKET-zh.md](docs/MARKET-zh.md) · Fiche en anglais : [docs/MARKET-en.md](docs/MARKET-en.md)
- Configuration : [docs/configuration.md](docs/configuration.md) · Compatibilité : [docs/compatibility.md](docs/compatibility.md)
- Scénario de captures d'écran : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licence : Apache-2.0 (voir [LICENSE](LICENSE))
