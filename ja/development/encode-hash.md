---
title: "Base64 エンコード・Data URI 変換"
description: "外部依存ゼロで UTF-8 テキストの Base64 / URL-Safe 変換と任意ファイルの Data URI 生成をローカル実行。"
url: "https://xingzuoshe.cn/ja/development/encode-hash/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Base64 エンコード・Data URI 変換

> 外部依存ゼロで UTF-8 テキストの Base64 / URL-Safe 変換と任意ファイルの Data URI 生成をローカル実行。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/encode-hash/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. エンコード/デコードと URL-Safe を選び入力するとリアルタイム変換。
2. 入替ボタンで逆変換をすぐ検証できます。
3. 10 MB 以下のファイルをドロップして Data URI を生成できます。

## ダウンロードと制限事項

外部ダウンロード不要。デコード時は data:...;base64, を自動除去します。

## 機能一覧

| タブ | 実装 | プライバシー |
| --- | --- | --- |
| Base64 | UTF-8 / Data URI | ローカル |
| JWT | Header/Payload/期限 | 送信ゼロ |
| SHA | Web Crypto API | テキスト/ファイル |

## よくある質問

### Base64 のデコード・エンコードはどう使いますか？

「エンコード」または「デコード」を選び、テキストを貼り付けるだけでリアルタイム変換されます。URL-Safe（- / _）や data:...;base64, 接頭辞の自動除去にも対応します。

### 画像やファイルを Base64 Data URI に変換できますか？

はい。10 MB 以下の任意のローカルファイルをドロップするだけで、HTML や CSS にそのまま貼れる Data URI をローカル生成できます。

### 入力したテキストやファイルは外部に送信されますか？

いいえ。外部依存ゼロで、すべての処理がブラウザ内のメモリだけで完結します。

## 関連ツール

- [URL エンコード・クエリ解析](https://xingzuoshe.cn/ja/development/url-encoder.md): URL パーセントエンコード/デコードをリアルタイム実行し、Query パラメータ一覧表を自動抽出。
- [JWT トークンデコーダー](https://xingzuoshe.cn/ja/development/jwt-decoder.md): JWT をローカルで色分け解析し、Header/Payload JSON と iat/nbf/exp 有効期限バッジを表示。
- [SHA ハッシュ・ファイルチェックサム](https://xingzuoshe.cn/ja/development/hash-generator.md): Web Crypto API でテキストやローカルファイルの SHA-256/512/384/1 を同時計算し期待値と自動照合。
