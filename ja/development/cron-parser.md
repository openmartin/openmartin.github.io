---
title: "Cron 式解析・プレビュー"
description: "標準 5 フィールド Cron 式を検証し、フィールド別構文ガイド・プリセット・次回 10 件の実行時刻を表示。"
url: "https://xingzuoshe.cn/ja/development/cron-parser/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Cron 式解析・プレビュー

> 標準 5 フィールド Cron 式を検証し、フィールド別構文ガイド・プリセット・次回 10 件の実行時刻を表示。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/cron-parser/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 5 フィールド Cron を入力またはプリセットを選択。
2. 各フィールドカードで構文リファレンスを確認。
3. 次回 10 回の予定時刻を確認しコピーします。

## ダウンロードと制限事項

外部ダウンロード不要。標準 5 フィールド形式対応。

## 5 フィールド Cron 構文早見表

| 位置 | 項目 | 範囲 |
| --- | --- | --- |
| 1–2 番目 | 分 / 時 | 0–59 / 0–23（* , - / 対応） |
| 3–4 番目 | 日 / 月 | 1–31 / 1–12 |
| 5 番目 | 曜日 | 0–6（0/7=日、1–5=平日） |

## よくある質問

### 実行時刻のタイムゾーンは？

ブラウザのローカルタイムゾーンで算出します。

### 範囲やステップ記法は使えますか？

はい、*/5 や 9-18 などの標準記法に対応しています。

### 6 桁の秒付き Cron に対応しますか？

標準 Unix crontab の 5 フィールド形式専用です。

## 関連ツール

- [Unix タイムスタンプ・日付計算](https://xingzuoshe.cn/ja/development/timestamp-cron.md): 現在 Unix 秒/ミリ秒クロック、多タイムゾーン・ISO 8601 変換、ISO 週番号・営業日数差計算をローカル実行。
- [正規表現テスター](https://xingzuoshe.cn/ja/development/regex-tester.md): ブラウザ内で正規表現の一致ハイライト・キャプチャ群・置換プレビュー・テンプレートを実行できます。
- [Linux chmod 権限計算機](https://xingzuoshe.cn/ja/development/chmod-calculator.md): Owner/Group/Other の R/W/X チェックボックスと 8 進数（755/644）・記号表記を双方向変換しコマンドコピー。
