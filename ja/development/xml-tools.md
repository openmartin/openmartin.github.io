---
title: "XML ツール＆XPath"
description: "XML 整形・圧縮、XML→JSON 変換、XPath 検索、HTML エンティティ変換をローカル実行。"
url: "https://xingzuoshe.cn/ja/development/xml-tools/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# XML ツール＆XPath

> XML 整形・圧縮、XML→JSON 変換、XPath 検索、HTML エンティティ変換をローカル実行。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/xml-tools/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. XML や HTML を入力。
2. 整形・圧縮・JSON・XPath などを実行。
3. 結果をコピー。

## ダウンロードと制限事項

外部依存ゼロ（DOMParser / XPath）。

## 機能

| 機能 | 実装 | 備考 |
| --- | --- | --- |
| 整形 / 圧縮 | 純粋 JS | 高速・依存ゼロ |
| JSON / XPath | DOMParser / evaluate | 厳密チェック |

## よくある質問

### XPath エラー時は？

XML の閉じタグを確認してください。

### 属性は残りますか？

@attributes として保持します。

### 外部依存ゼロ？

はい。

## 関連ツール

- [JSON / YAML / CSV 相互変換](https://xingzuoshe.cn/ja/development/data-format-converter.md): JSON・YAML・CSV をローカルで相互変換。区切り文字や Excel 向け UTF-8 BOM に対応。
- [JSONフォーマッター](https://xingzuoshe.cn/ja/development/json-formatter.md): ブラウザ内でJSONを検証、インデント、またはミニファイできます。
- [SQL 整形＆圧縮](https://xingzuoshe.cn/ja/development/sql-formatter.md): Standard SQL・MySQL・PostgreSQL・SQLite・T-SQL・BigQuery 対応のローカル SQL フォーマッター。
