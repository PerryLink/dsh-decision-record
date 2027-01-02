# dsh-decision-record

[简体中文](README.md) | [English](README-en.md) | **繁體中文** | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

面向 **DeepSeek Harness（DSH 0.3/0.4.x）** 的確定性架構決策紀錄（ADR）提煉外掛。零模型呼叫、零執行期相依，依中英文線索詞從當前會話或匯出 JSONL/文字中萃取決策句、上下文、備選方案、後果與原始訊息證據，支援 `nygard` 與 `madr` 雙模板。

## 安裝

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **相容性**：DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（相容 `0.4.1-alpha.1` 預設 PTC 模式），Node.js `^24.22.3 || >=26.13.1`。
- **生態協同**：輸出定位為供工程師編輯的 ADR 初稿，結構合規校驗可搭配 `dsh-adr-check`。

## 工具與命令

本外掛提供 1 個執行期工具與 1 個 CLI（無獨立 Web UI）：

| 元件 | 入口 | 用途 |
| --- | --- | --- |
| 執行期工具 | `decision_record` | 直接讀取當前會話訊息，產出 ADR 初稿（支援 `format`、`maxDecisions`、`template`）。 |
| CLI 會話模式 | `dsh-decision-record session <file.jsonl>` | 解析含 `user/message` / `assistant/message` 的匯出會話並生成 ADR 初稿。 |
| CLI 文字模式 | `dsh-decision-record text <notes.md> --json` | 將整份筆記文字萃取為決策並輸出 JSON 或 Markdown。 |

## 典型用法

1. **會話內提煉 ADR**：於對話中呼叫 `decision_record` 並指定 `"template": "madr"`，快速產出附原始證據的 MADR 初稿。
2. **離線 CLI 掃描**：針對匯出的 `session.jsonl` 執行 `dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"`。
3. **人工複核定稿**：依每筆決策附帶的原始訊息證據審校後納入團隊 ADR 庫。

## 設定

外掛透過 `cordis.patch.yml` 掛載，無需額外設定鍵。完整參數與線索詞清單見 [docs/configuration.md](docs/configuration.md)。

## 安全與隱私

- **零網路、零模型呼叫**：`decision_record` 僅讀取當前會話記憶體訊息，不讀寫本地檔案、不發起任何網路請求。
- **CLI 寫盤邊界**：僅於顯式指定 `--out` 時才寫入目標檔，不讀寫宿主會話日誌。

## 更多文件與授權

- 中文市場說明：[docs/MARKET-zh.md](docs/MARKET-zh.md) · 英文市場說明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 參數與線索詞：[docs/configuration.md](docs/configuration.md) · 相容性：[docs/compatibility.md](docs/compatibility.md)
- 實拍截圖分鏡計畫：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 開源授權：Apache-2.0（詳見 [LICENSE](LICENSE)）
