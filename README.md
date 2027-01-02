# dsh-decision-record

**简体中文** | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

面向 **DeepSeek Harness（DSH 0.3/0.4.x）** 的确定性架构决策记录（ADR）提炼插件。零模型调用、零运行时依赖，基于中英文线索词从当前会话或导出的 JSONL/文本中提取决策句、上下文约束、备选方案、后果与原始证据消息，支持 `nygard` 与 `madr` 双模板。

## 安装

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **兼容性**：DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（兼容 `0.4.1-alpha.1` 默认 PTC 模式），Node.js `^24.22.3 || >=26.13.1`。
- **生态协同**：输出定位为供工程师编辑的 ADR 初稿，结构合规校验可搭配 `dsh-adr-check`。

## 工具与命令

本插件提供 1 个运行时工具与 1 个 CLI（无独立 Web UI）：

| 组件 | 入口 | 用途 |
| --- | --- | --- |
| 运行时工具 | `decision_record` | 直接读取当前会话消息，提取 ADR 初稿（支持 `format`、`maxDecisions`、`template`）。 |
| CLI 会话模式 | `dsh-decision-record session <file.jsonl>` | 解析含 `user/message` / `assistant/message` 的导出会话并生成 ADR 初稿。 |
| CLI 文本模式 | `dsh-decision-record text <notes.md> --json` | 将整份笔记文本作为单条消息提取决策并输出 JSON 或 Markdown。 |

## 典型用法

1. **会话内提炼 ADR**：在对话中调用 `decision_record` 并指定 `"template": "madr"`，快速生成带原消息证据的 MADR 初稿。
2. **离线 CLI 扫描**：对导出的 `session.jsonl` 执行 `dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"`。
3. **人工复核定稿**：结合每条决策附带的原始消息证据复核删改，再纳入团队 ADR 仓库。

## 配置

插件通过 `cordis.patch.yml` 挂载，无需额外配置键。完整工具参数、CLI 选项与中英文线索词清单见 [docs/configuration.md](docs/configuration.md)。

## 安全与隐私

- **零网络、零模型调用**：运行时工具 `decision_record` 仅读取当前会话内存消息，不读写本地文件、不发起任何网络请求。
- **CLI 写盘边界**：仅当 CLI 显式指定 `--out` 时才写入目标文件，不读写宿主 `plugin:timeline` 或会话日志。

## 更多文档与许可

- 中文市场说明：[docs/MARKET-zh.md](docs/MARKET-zh.md) · 英文市场说明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 参数与线索词说明：[docs/configuration.md](docs/configuration.md) · 兼容性说明：[docs/compatibility.md](docs/compatibility.md)
- 实拍截图分镜计划：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 开源协议：Apache-2.0（详见 [LICENSE](LICENSE)）
