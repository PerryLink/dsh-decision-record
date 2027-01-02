# dsh-decision-record

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | **Русский**

Детерминированный экстрактор записей об архитектурных решениях (ADR) для **DeepSeek Harness (DSH 0.3/0.4.x)**. Без вызовов LLM и без runtime-зависимостей анализирует текущую сессию или экспортированные JSONL/текстовые файлы, извлекая решения, контекст, альтернативы, последствия и цитаты исходных сообщений в формате `nygard` или `madr`.

## Установка

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **Совместимость**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (совместимо с режимом PTC по умолчанию в `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`.
- **Экосистема**: Создаёт черновики ADR для доработки инженерами; для структурной проверки сочетается с `dsh-adr-check`.

## Инструменты и CLI

Плагин предоставляет 1 инструмент выполнения и 1 CLI (без отдельного Web UI):

| Компонент | Точка входа | Назначение |
| --- | --- | --- |
| Инструмент runtime | `decision_record` | Извлекает черновик ADR из активной сессии (`format`, `maxDecisions`, `template`). |
| CLI (режим сессии) | `dsh-decision-record session <file.jsonl>` | Разбирает экспортированный JSONL-лог сессии в черновик ADR. |
| CLI (текстовый режим) | `dsh-decision-record text <notes.md> --json` | Извлекает решения из заметок в формате JSON или Markdown. |

## Типовой сценарий

1. **Извлечение из сессии**: Вызовите `decision_record` с `"template": "madr"`, чтобы получить черновик MADR с цитатами.
2. **Офлайн-разбор через CLI**: Запустите `dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"`.
3. **Проверка человеком**: Сверьте извлечённые решения с исходными сообщениями перед добавлением в репозиторий ADR.

## Конфигурация

Подключается через `cordis.patch.yml` и не требует дополнительных ключей конфигурации. Подробности см. в [docs/configuration.md](docs/configuration.md).

## Безопасность и приватность

- **Без сети и без вызовов LLM**: `decision_record` читает только сообщения текущей сессии в памяти, без обращения к диску и сети.
- **Явная запись CLI**: CLI записывает файл на диск только при явном указании `--out`.

## Документация и лицензия

- Описание для маркета (китайский): [docs/MARKET-zh.md](docs/MARKET-zh.md) · (английский): [docs/MARKET-en.md](docs/MARKET-en.md)
- Конфигурация: [docs/configuration.md](docs/configuration.md) · Совместимость: [docs/compatibility.md](docs/compatibility.md)
- План скриншотов: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Лицензия: Apache-2.0 (см. [LICENSE](LICENSE))
