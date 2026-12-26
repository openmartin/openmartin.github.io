---
title: "Unix タイムスタンプ・日付計算"
description: "現在 Unix 秒/ミリ秒クロック、多タイムゾーン・ISO 8601 変換、ISO 週番号・営業日数差計算をローカル実行。"
url: "https://xingzuoshe.cn/ja/development/timestamp-cron/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Unix タイムスタンプ・日付計算

> 現在 Unix 秒/ミリ秒クロック、多タイムゾーン・ISO 8601 変換、ISO 週番号・営業日数差計算をローカル実行。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/timestamp-cron/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. Unix タイムスタンプを入力して主要タイムゾーンと ISO 8601 を一括確認。
2. 右側で日時を選ぶと Unix 秒/ms・ISO を算出。
3. ISO 週番号・日付差タブで週番号や営業日数を計算します。

## ダウンロードと制限事項

外部ダウンロード不要。10 桁秒・13 桁ミリ秒を自動判別します。

## Cron フィールド

| 項目 | 範囲 | 記号 |
| --- | --- | --- |
| 分 | 0–59 | * / , - |
| 時 | 0–23 | * / , - |
| 日・月 | 1–31 / 1–12 | * / , - |

## よくある質問

### 秒とミリ秒の判定は？

桁数で自動判定します。

### ISO 週番号の基準は？

ISO 8601（月曜始まり）。

### 6 項目 Cron に対応？

標準 5 項目のみ対応です。

## 関連ツール

- [Cron 式解析・プレビュー](https://xingzuoshe.cn/ja/development/cron-parser.md): 標準 5 フィールド Cron 式を検証し、フィールド別構文ガイド・プリセット・次回 10 件の実行時刻を表示。
- [JWT トークンデコーダー](https://xingzuoshe.cn/ja/development/jwt-decoder.md): JWT をローカルで色分け解析し、Header/Payload JSON と iat/nbf/exp 有効期限バッジを表示。
- [単位・CSS 変換ツール](https://xingzuoshe.cn/ja/office/unit-converter.md): 長さ・重さ・温度・面積・速度・SI/IEC 容量の一覧変換と CSS px ↔ rem / vw 計算をワンクリックコピー。
