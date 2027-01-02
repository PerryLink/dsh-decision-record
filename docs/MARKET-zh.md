# Decision Record 市场说明（中文）

## 一句话定位

`dsh-decision-record` 是面向 **DeepSeek Harness（DSH 0.3/0.4.x）** 的确定性架构决策记录（ADR）提炼插件：补充时间线背后“为什么这样做”的脉络，零模型调用即可将当前会话或导出的 JSONL/文本提炼为可复现的 ADR 初稿。

## 核心能力

- **确定性线索词提取**：基于中英文决策线索词（如 `decided`、`adopt`、`决定`、`采用`、`改用`、`权衡`、`拍板`）扫描消息并收集上下文、备选方案与后果风险，同一份会话重复运行结果完全一致。
- **双模板与双格式**：默认输出标准 `nygard` 章节结构，支持一键切换 `madr` 模板，并可输出 Markdown 或结构化 JSON。
- **运行时工具 + CLI 双形态**：提供 `decision_record` 运行时工具（直接读取 `exec.agent.session.deriveMessages()`）以及 `dsh-decision-record` 命令行工具（`session` JSONL 与 `text` 文本模式）。
- **可追溯原消息证据**：每条提炼出的决策均附带原始消息证据，便于工程师复核与定稿（结构合规校验可配合 `dsh-adr-check`）。

## 为什么选择它

- **零网络、零模型调用、零运行时依赖**：运行时工具仅读取当前会话内存消息，不读写本地文件、不访问外网；CLI 仅在显式传入 `--out` 时写入指定目标文件。

## 安装与配置

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

无需额外插件配置键，完整工具参数与 CLI 选项见 [configuration.md](configuration.md)。

## 兼容性与许可

- **DSH 版本**：`>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（兼容 `0.4.1-alpha.1` 默认 PTC 模式）
- **Node.js 版本**：`^24.22.3 || >=26.13.1`
- **开源协议**：Apache-2.0（详见 [LICENSE](../LICENSE)）
