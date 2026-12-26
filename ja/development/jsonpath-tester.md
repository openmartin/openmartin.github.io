---
title: "JSONPath オンラインテスター"
description: "$.a.b・[*]・[0]・$..key などの JSONPath クエリをブラウザ内でリアルタイム検証。"
url: "https://xingzuoshe.cn/ja/development/jsonpath-tester/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# JSONPath オンラインテスター

> $.a.b・[*]・[0]・$..key などの JSONPath クエリをブラウザ内でリアルタイム検証。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/jsonpath-tester/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 左に JSON を貼り付け、上に JSONPath 式を入力（またはプリセット選択）。
2. 一致結果と件数をリアルタイム確認。
3. 結果をワンクリックコピーします。

## ダウンロードと制限事項

外部ダウンロード不要。

## JSONPath 構文早見表

| 式 | 意味 | 例 |
| --- | --- | --- |
| $.a.b | プロパティ参照 | $.user.name |
| $.items[*].id | 配列全要素の項目抽出 | $.items[*].title |
| $..price | 全階層を再帰検索 | $..id |

## よくある質問

### 入力中にリアルタイム評価されますか？

はい、JSON や式を変更すると自動で結果と件数が更新されます。

### 結果が配列になる理由は？

JSONPath 仕様に従い一致値を配列で返すためです。

### JSON は送信されますか？

いいえ、完全にブラウザ内ローカル評価です。

## 関連ツール

- [JSON からコード型定義生成](https://xingzuoshe.cn/ja/development/json-to-types.md): JSON から TypeScript・Zod・JSON Schema・Go struct・Rust Serde・Python Pydantic・Java class をローカル生成。
- [JSONフォーマッター](https://xingzuoshe.cn/ja/development/json-formatter.md): ブラウザ内でJSONを検証、インデント、またはミニファイできます。
- [XML ツール＆XPath](https://xingzuoshe.cn/ja/development/xml-tools.md): XML 整形・圧縮、XML→JSON 変換、XPath 検索、HTML エンティティ変換をローカル実行。
