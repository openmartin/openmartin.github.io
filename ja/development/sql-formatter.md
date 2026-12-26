---
title: "SQL 整形＆圧縮"
description: "Standard SQL・MySQL・PostgreSQL・SQLite・T-SQL・BigQuery 対応のローカル SQL フォーマッター。"
url: "https://xingzuoshe.cn/ja/development/sql-formatter/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# SQL 整形＆圧縮

> Standard SQL・MySQL・PostgreSQL・SQLite・T-SQL・BigQuery 対応のローカル SQL フォーマッター。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/sql-formatter/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. SQL を貼り付け方言とインデントを選択。
2. 整形または圧縮を実行。
3. 結果をコピー。

## ダウンロードと制限事項

必要時に sql-formatter を読み込みます。

## モード比較

| モード | 出力 | 用途 |
| --- | --- | --- |
| 整形 | インデント・大文字小文字統一 | コードレビュー |
| 圧縮 | コメント除去・1行化 | ログ・パラメータ |

## よくある質問

### 対応方言は？

Standard SQL・MySQL・PostgreSQL・SQLite・T-SQL・BigQuery。

### SQL を実行しますか？

いいえ、整形のみです。

### Tab に対応？

2スペース・4スペース・Tab に対応。

## 関連ツール

- [JSON からコード型定義生成](https://xingzuoshe.cn/ja/development/json-to-types.md): JSON から TypeScript・Zod・JSON Schema・Go struct・Rust Serde・Python Pydantic・Java class をローカル生成。
- [JSON / YAML / CSV 相互変換](https://xingzuoshe.cn/ja/development/data-format-converter.md): JSON・YAML・CSV をローカルで相互変換。区切り文字や Excel 向け UTF-8 BOM に対応。
- [テキスト差分比較](https://xingzuoshe.cn/ja/development/text-diff.md): 2つのテキストやコードの変更箇所をブラウザー内で即座に比較。並列・統合ビュー、行内ハイライト、パッチコピー対応。
