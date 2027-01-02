# dsh-decision-record 实拍截图分镜脚本（Screenshot Storyboard）

> **当前状态**：仓库已保留既有实拍图 `docs/assets/dsh-decision-record-plugins-card-2026-12-13.png`（不删除）；11 语 README 暂不嵌入新增占位 `<img>`，待后续按统一 `1440×900` 规范完成全套实拍后再统一回填。
> **建议落盘目录**：`C:\dshcap\dsh-decision-record\`

## 计划分镜（1440×900 PNG，脱敏演示数据）

| 序号 | 目标文件名 | 场景主题 | 展示要素 | 脱敏要求 |
| --- | --- | --- | --- | --- |
| 1 | `01-session-adr-madr.png` | 会话提炼 MADR 初稿 | 在 DSH 对话调用 `decision_record`（`template: "madr"`），展示提取的决策句、备选方案、后果与原消息证据 | 使用虚构架构讨论示例，不含真实内部系统名 |
| 2 | `02-cli-session-jsonl.png` | CLI 解析导出会话 JSONL | 展示 `dsh-decision-record session session.jsonl` 在终端输出 Markdown 与 `--json` 结构化结果 | 隐去本地用户名与个人工作路径 |
| 3 | `03-plugin-card.png` | DSH Desktop 插件详情页 | `1440×900` 标准分辨率下的插件市场详情卡与已启用状态 | 确保界面无令牌或隐私信息 |

## 实拍验收清单

1. 分辨率统一 `1440×900`，PNG 无裁切、无系统弹窗遮挡。
2. 保留原有 `docs/assets/` 历史文件不动；新实拍脱敏确认后再拷入 `docs/screenshots/` 并同步更新 11 语 README。
