# dsh-decision-record

[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

简体中文 | [English](README-en.md)

**将 DeepSeek Harness 会话确定性地提炼为架构决策记录（ADR）初稿：提取决策句、上下文约束、备选方案、后果与原始证据消息，零模型调用。**

![dsh-decision-record 在 DeepSeek Harness Web UI 中的真实插件详情页截图](docs/assets/dsh-decision-record-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（兼容 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 零运行时依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**739**（2026-12-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-decision-record)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### 装完后第一句试试

> 用 `decision_record` 从当前会话提炼一份 MADR 模板的架构决策记录（ADR）初稿，并附上对应原消息证据。

## 简介

DeepSeek Harness 的时间线记录了“发生了什么”，`dsh-decision-record` 则补充“为什么这样做”。插件通过确定性中英文线索词扫描会话中的用户与助手消息，输出包含决策句、上下文、备选方案、后果风险与原消息证据的 Markdown ADR 初稿（支持 `nygard` 与 `madr` 模板），同一份会话每次运行结果完全一致。

> **发布状态**：npm 发布待定，当前建议通过 GitHub 渠道安装（`dsh plugin --profile <name> add github:PerryLink/dsh-decision-record`）。

## 快速上手

1. 安装插件：

```sh
dsh plugin --profile <profile> add github:PerryLink/dsh-decision-record
```

2. 验证挂载或在本地使用 CLI 扫描导出的会话 JSONL：

```sh
# macOS / Linux
dsh --profile <profile> --dump-config | grep dsh-decision-record
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-decision-record
dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"
```

3. 在对话中调用 `decision_record` 工具即可基于当前会话生成 ADR 初稿。卸载请执行 `dsh plugin --profile <profile> remove dsh-decision-record`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **确定性线索词提取**：基于中英文决策线索词扫描消息，零模型调用，重复运行结果完全可复现。
- **双模板支持**：默认输出标准 `nygard` 章节结构，可通过 `--template madr` 或工具参数 `"template": "madr"` 切换至 MADR 模板。
- **双入口形态**：同时提供运行时工具 `decision_record`（直接读取当前会话消息）与 `dsh-decision-record` CLI（支持 `session` JSONL 与 `text` 文本文件）。
- **可追溯证据锚点**：每条提取出的决策均附带对应的原始消息证据，便于人工复核与编辑。

## 工作原理

运行时工具直接读取 `exec.agent.session.deriveMessages()`，按中英文决策词表（如 `decided`、`choose/chose`、`adopt`、`决定`、`采用`、`改用`、`权衡`、`拍板` 等）定位决策句，并以独立的备选方案/后果线索词收集相邻上下文，最终按选定模板渲染为 Markdown 或 JSON。

## 命令、工具与界面

| 组件 | 入口 | 用途 |
|---|---|---|
| 运行时工具 | `decision_record` | 从当前会话提取 ADR 初稿（支持 `format`、`maxDecisions`、`template`） |
| CLI 会话模式 | `dsh-decision-record session <file.jsonl>` | 解析含 `user/message` / `assistant/message` 的导出会话 |
| CLI 文本模式 | `dsh-decision-record text <notes.md> --json` | 将整份笔记文本作为单条消息提取并输出 JSON |

## 配置

插件通过 `cordis.patch.yml` 挂载，无需额外 Config 键。完整工具参数、CLI 选项与中英文线索词清单见 [docs/configuration.md](docs/configuration.md)。

```yaml
- insert:
    - id: dsh-decision-record
      name: dsh-decision-record
```

## 安全边界、权限与已知限制

- **零网络、零模型调用**：运行时工具 `decision_record` 仅读取当前会话内存消息，不读写本地文件、不访问网络。
- **CLI 写盘边界**：仅当 CLI 显式指定 `--out` 时才写入目标文件，不读写宿主 `plugin:timeline` 或会话日志。
- **初稿定位**：基于规则线索词可能存在误报，输出定位为供工程师编辑的 ADR 初稿而非最终裁决；结构合规校验请配合 `dsh-adr-check`。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（兼容 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`（零运行时依赖）

## 扩展与进阶

可在架构评审或交接前运行 `dsh-decision-record session session.jsonl --template madr --out docs/adr/0001.md` 生成初稿，再交给团队编辑定稿并纳入版本库。

## FAQ

- **提取 ADR 会消耗额外大模型 Token 吗？**
  不会。提取完全基于确定性规则与线索词，不发起任何模型调用。
- **支持中文会话吗？**
  支持。内置英文与中文两套决策线索词（如`决定`、`采用`、`放弃`、`取舍`、`权衡`、`拍板`等）。
- **它和 `dsh-adr-check` 有什么区别？**
  `dsh-decision-record` 负责从会话生成 ADR 初稿，`dsh-adr-check` 负责检查已有 ADR 文档的结构完整性，两者互补。

## 生态与互操作

属于 PerryLink DeepSeek Harness 插件家族，可与会话交接及架构校验类插件协同使用。完整 99 个插件清单见 [docs/family.md](docs/family.md)。

## 开发与许可证

- 本地验证：`pnpm test`（`node --test tests/*.test.mjs`）
- 许可证：Apache-2.0（见 [LICENSE](LICENSE)）

<!-- automd:footer -->
© PerryLink · Apache-2.0 · [GitHub](https://github.com/PerryLink/dsh-decision-record)
<!-- /automd:footer -->
