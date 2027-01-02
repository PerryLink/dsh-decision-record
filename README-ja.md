# dsh-decision-record

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | **日本語** | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness（DSH 0.3/0.4.x）** 向けの決定論的アーキテクチャ決定記録（ADR）抽出プラグイン。モデル呼び出しゼロ・ランタイム依存ゼロで、現在のセッションやエクスポート済み JSONL／テキストから決定事項、背景、代替案、影響、原文証跡メッセージを抽出し、`nygard` または `madr` 形式で出力します。

## インストール

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **互換性**：DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（`0.4.1-alpha.1` デフォルト PTC モード対応）、Node.js `^24.22.3 || >=26.13.1`。
- **連携プラグイン**：エンジニアが編集するための ADR 草案を生成します。構造検証は `dsh-adr-check` と併用できます。

## ツールと CLI

独立した Web UI を持たず、1 つのランタイムツールと 1 つの CLI を提供します。

| コンポーネント | エントリポイント | 用途 |
| --- | --- | --- |
| ランタイムツール | `decision_record` | 現在のセッションから ADR 草案を抽出（`format`、`maxDecisions`、`template` 対応）。 |
| CLI セッションモード | `dsh-decision-record session <file.jsonl>` | エクスポート済み JSONL セッションを解析して ADR 草案を生成。 |
| CLI テキストモード | `dsh-decision-record text <notes.md> --json` | メモテキストから決定事項を抽出し JSON または Markdown で出力。 |

## 主な使い方

1. **セッション内抽出**：`decision_record` を `"template": "madr"` で呼び出し、原文証跡付きの MADR 草案を作成します。
2. **オフライン CLI 解析**：`dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"` を実行します。
3. **人間による最終確認**：添付された原文メッセージを参照して内容を精査し、チームの ADR リポジトリへ反映します。

## 設定

`cordis.patch.yml` でマウントされ、追加の設定キーは不要です。引数や手がかり語一覧は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティとプライバシー

- **外部通信・LLM 呼び出しゼロ**：`decision_record` はメモリ上のセッションメッセージのみ参照し、ファイル読み書きや通信を行いません。
- **明示的な CLI 書き込み**：CLI は `--out` を明示指定した場合のみファイルへ書き出します。

## ドキュメントとライセンス

- 中国語マーケット説明：[docs/MARKET-zh.md](docs/MARKET-zh.md) · 英語マーケット説明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 設定詳細：[docs/configuration.md](docs/configuration.md) · 互換性：[docs/compatibility.md](docs/compatibility.md)
- スクリーンショット計画：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- ライセンス：Apache-2.0（詳細は [LICENSE](LICENSE) を参照）
