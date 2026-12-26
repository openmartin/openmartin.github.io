---
title: "URL エンコード・クエリ解析"
description: "URL パーセントエンコード/デコードをリアルタイム実行し、Query パラメータ一覧表を自動抽出。"
url: "https://xingzuoshe.cn/ja/development/url-encoder/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# URL エンコード・クエリ解析

> URL パーセントエンコード/デコードをリアルタイム実行し、Query パラメータ一覧表を自動抽出。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/url-encoder/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. エンコード/デコードを選び URL またはクエリを入力。
2. 出力と下のパラメータ表を確認。
3. 入替またはコピーして利用します。

## ダウンロードと制限事項

外部ダウンロード不要。

## 主な URL エンコード文字

| 元の文字 | 変換後 | 用途 |
| --- | --- | --- |
| スペース | %20 / + | クエリでは + または %20 |
| UTF-8 文字 | %E6%98%9F... | 各バイトを %XX 化 |
| & / = / ? | %26 / %3D / %3F | 区切り衝突の防止 |

## よくある質問

### クエリパラメータは自動分解されますか？

はい、下の表に Key / Value 一覧が表示されます。

### デコード時に + は空白になりますか？

はい、フォームエンコード形式に対応しています。

### URL は外部送信されますか？

いいえ、完全にローカル処理です。

## 関連ツール

- [Base64 エンコード・Data URI 変換](https://xingzuoshe.cn/ja/development/encode-hash.md): 外部依存ゼロで UTF-8 テキストの Base64 / URL-Safe 変換と任意ファイルの Data URI 生成をローカル実行。
- [cURL コード変換](https://xingzuoshe.cn/ja/development/curl-converter.md): cURL コマンドを JavaScript fetch・Python requests・Go net/http・Java HttpClient に変換。
- [JWT トークンデコーダー](https://xingzuoshe.cn/ja/development/jwt-decoder.md): JWT をローカルで色分け解析し、Header/Payload JSON と iat/nbf/exp 有効期限バッジを表示。
