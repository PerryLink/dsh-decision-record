# dsh-decision-record

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | **Español** | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Extractor determinista de Registros de Decisión de Arquitectura (ADR) para **DeepSeek Harness (DSH 0.3/0.4.x)**. Sin llamadas a LLM ni dependencias de ejecución, analiza sesiones activas o archivos JSONL/texto con pistas bilingües para extraer decisiones, contexto, alternativas, consecuencias y mensajes de evidencia en formato `nygard` o `madr`.

## Instalación

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **Compatibilidad**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (compatible con el modo PTC predeterminado de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`.
- **Integración**: Genera borradores ADR editables; combínalo con `dsh-adr-check` para validación estructural.

## Herramientas y CLI

Este plugin ofrece 1 herramienta en tiempo de ejecución y 1 CLI (sin Web UI independiente):

| Componente | Punto de entrada | Propósito |
| --- | --- | --- |
| Herramienta runtime | `decision_record` | Extrae un borrador ADR desde la sesión actual (`format`, `maxDecisions`, `template`). |
| CLI modo sesión | `dsh-decision-record session <file.jsonl>` | Analiza sesiones JSONL exportadas y genera un borrador ADR. |
| CLI modo texto | `dsh-decision-record text <notes.md> --json` | Extrae decisiones de notas de texto y devuelve JSON o Markdown. |

## Flujo habitual

1. **Extracción en sesión**: Llama a `decision_record` con `"template": "madr"` para redactar un MADR respaldado por mensajes originales.
2. **Escaneo CLI offline**: Ejecuta `dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"`.
3. **Revisión humana**: Verifica cada decisión junto a su cita original antes de archivarla.

## Configuración

Se monta mediante `cordis.patch.yml` y no requiere claves adicionales de configuración. Consulta parámetros y listas de pistas en [docs/configuration.md](docs/configuration.md).

## Seguridad y privacidad

- **Cero red y cero llamadas LLM**: `decision_record` solo lee los mensajes en memoria de la sesión actual, sin acceso a disco ni red.
- **Escritura explícita del CLI**: El CLI solo escribe en disco cuando se indica explícitamente `--out`.

## Documentación y licencia

- Ficha de mercado en chino: [docs/MARKET-zh.md](docs/MARKET-zh.md) · Ficha en inglés: [docs/MARKET-en.md](docs/MARKET-en.md)
- Configuración: [docs/configuration.md](docs/configuration.md) · Compatibilidad: [docs/compatibility.md](docs/compatibility.md)
- Plan de capturas de pantalla: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licencia: Apache-2.0 (ver [LICENSE](LICENSE))
