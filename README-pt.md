# dsh-decision-record

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | **Português** | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Extrator determinístico de Registros de Decisão Arquitetural (ADR) para **DeepSeek Harness (DSH 0.3/0.4.x)**. Com zero chamadas de LLM e zero dependências de runtime, analisa sessões ativas ou arquivos JSONL/texto com pistas bilíngues para extrair decisões, contexto, alternativas, consequências e mensagens de evidência em `nygard` ou `madr`.

## Instalação

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **Compatibilidade**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (compatível com o modo PTC padrão de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`.
- **Ecossistema**: Gera rascunhos de ADR para revisão humana; combine com `dsh-adr-check` para checagem estrutural.

## Ferramentas e CLI

Este plugin oferece 1 ferramenta de runtime e 1 CLI (sem Web UI própria):

| Componente | Entrada | Finalidade |
| --- | --- | --- |
| Ferramenta runtime | `decision_record` | Extrai um rascunho de ADR da sessão atual (`format`, `maxDecisions`, `template`). |
| CLI modo sessão | `dsh-decision-record session <file.jsonl>` | Analisa sessões JSONL exportadas e gera o rascunho de ADR. |
| CLI modo texto | `dsh-decision-record text <notes.md> --json` | Extrai decisões de anotações de texto em JSON ou Markdown. |

## Fluxo típico

1. **Extração na sessão**: Chame `decision_record` com `"template": "madr"` para gerar um MADR com evidências literais.
2. **Análise offline via CLI**: Execute `dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"`.
3. **Revisão humana**: Valide cada decisão com o trecho original antes de versionar no repositório de ADRs.

## Configuração

Montado via `cordis.patch.yml` sem necessidade de chaves adicionais. Parâmetros e listas de pistas em [docs/configuration.md](docs/configuration.md).

## Segurança e privacidade

- **Zero rede e zero chamadas de LLM**: `decision_record` lê apenas mensagens em memória da sessão atual, sem E/S de disco ou rede.
- **Escrita explícita no CLI**: O CLI só grava em disco quando `--out` é informado explicitamente.

## Documentação e licença

- Ficha de mercado em chinês: [docs/MARKET-zh.md](docs/MARKET-zh.md) · Ficha em inglês: [docs/MARKET-en.md](docs/MARKET-en.md)
- Configuração: [docs/configuration.md](docs/configuration.md) · Compatibilidade: [docs/compatibility.md](docs/compatibility.md)
- Roteiro de capturas de tela: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licença: Apache-2.0 (consulte [LICENSE](LICENSE))
