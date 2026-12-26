---
title: "JSON / YAML / CSV 相互変換"
description: "JSON・YAML・CSV をローカルで相互変換。区切り文字や Excel 向け UTF-8 BOM に対応。"
url: "https://xingzuoshe.cn/ja/development/data-format-converter/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# JSON / YAML / CSV 相互変換

> JSON・YAML・CSV をローカルで相互変換。区切り文字や Excel 向け UTF-8 BOM に対応。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/data-format-converter/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 入力/出力形式を選びデータを貼り付けます。
2. 区切り・字下げ・BOM を調整します。
3. 変換後にコピーまたは保存します。

## ダウンロードと制限事項

ローカル完結。YAML 時のみ js-yaml を読み込みます。

## 変換の特徴

| 変換 | 詳細 | ヒント |
| --- | --- | --- |
| JSON ↔ YAML | ネスト構造維持 | K8s/Docker |
| JSON → CSV | RFC 4180 形式 | Excel は BOM 推奨 |

## よくある質問

### UTF-8 BOM を付ける理由？

Windows 版 Excel での文字化けを防ぎます。

### YAML 解析は安全？

js-yaml 4.1.0 は標準で安全ロードです。

### 設定ファイルは送信される？

いいえ、ローカル完結です。

## 関連ツール

- [JSONフォーマッター](https://xingzuoshe.cn/ja/development/json-formatter.md): ブラウザ内でJSONを検証、インデント、またはミニファイできます。
- [XML ツール＆XPath](https://xingzuoshe.cn/ja/development/xml-tools.md): XML 整形・圧縮、XML→JSON 変換、XPath 検索、HTML エンティティ変換をローカル実行。
- [Excel / CSV ビューア＆変換](https://xingzuoshe.cn/ja/office/spreadsheet-tool.md): .xlsx・.csv・.tsv をローカルで開き、シート切替・検索・CSV/JSON/XLSX 変換。
