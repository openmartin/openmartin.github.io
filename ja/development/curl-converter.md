---
title: "cURL コード変換"
description: "cURL コマンドを JavaScript fetch・Python requests・Go net/http・Java HttpClient に変換。"
url: "https://xingzuoshe.cn/ja/development/curl-converter/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# cURL コード変換

> cURL コマンドを JavaScript fetch・Python requests・Go net/http・Java HttpClient に変換。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/curl-converter/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. cURL コマンドを貼り付け。
2. 変換先言語を選択。
3. 生成コードをコピー。

## ダウンロードと制限事項

外部依存ゼロ（-X/-H/-d/-u/--url 対応）。

## 出力先

| 言語 | API | 用途 |
| --- | --- | --- |
| JS / Python | fetch / requests | スクリプト・試作 |
| Go / Java | net/http / HttpClient | サーバー開発 |

## よくある質問

### 複数行 cURL 対応？

はい、\ 継続行を結合します。

### Basic 認証 (-u)？

はい、自動変換します。

### トークンは送信されますか？

いいえ、ブラウザ内で処理します。

## 関連ツール

- [JSONフォーマッター](https://xingzuoshe.cn/ja/development/json-formatter.md): ブラウザ内でJSONを検証、インデント、またはミニファイできます。
- [Base64 エンコード・Data URI 変換](https://xingzuoshe.cn/ja/development/encode-hash.md): 外部依存ゼロで UTF-8 テキストの Base64 / URL-Safe 変換と任意ファイルの Data URI 生成をローカル実行。
- [.gitignore 生成器](https://xingzuoshe.cn/ja/development/gitignore-generator.md): 言語・フレームワーク・IDE・OS の 22 テンプレートを組み合わせ、重複ルールを自動除去して出力。
