# dsh-decision-record 配置、工具参数与线索词参考

本文档汇总 `dsh-decision-record` 的 Cordis 挂载、运行时工具 `decision_record` 参数、CLI 用法与中英文决策线索词。

## 1. Cordis 挂载配置

`dsh-decision-record` 无需额外 Config 键，`cordis.patch.yml` 仅挂载插件本体：

```yaml
- insert:
    - id: dsh-decision-record
      name: dsh-decision-record
```

## 2. 运行时工具参数（`decision_record`）

| 参数 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `format` | `string` | `"markdown"` | 输出格式（`markdown` 或 JSON） |
| `maxDecisions` | `number` | `20` | 单次扫描最多提取的决策条目数 |
| `template` | `string` | `"nygard"` | ADR 章节模板，支持 `nygard`（默认）或 `madr` |

`decision_record` 仅读取 `exec.agent.session.deriveMessages()`，无文件读写、无网络请求、无模型调用。

## 3. CLI 用法

```sh
dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"
dsh-decision-record text notes.md --json
dsh-decision-record session session.jsonl --template madr
```

- `session` 子命令解析包含 `user/message` / `assistant/message` 事件的 DSH 会话导出 JSONL。
- `text` 子命令将整个文本文件视为单条消息扫描。
- 仅在显式传入 `--out` 时写入本地文件。

## 4. 中英文决策线索词

- **英文**：`decided`、`choose/chose`、`adopt`、`switch to`、`instead of`、`trade-off`、`we will`、`rejected`、`abandoned`。
- **中文**：`决定`、`选择`、`采用`、`改用`、`放弃`、`取舍`、`权衡`、`方案`、`替代`、`不采用`、`拍板`。
- 备选方案与后果使用独立的精简线索词集合；输出定位为供人工修订的 ADR 初稿。
