---
title: "UUID / NanoID ジェネレーター"
description: "Web Crypto で UUID v4・時系列 RFC 9562 UUID v7・NanoID を一括生成。大文字・ハイフン除去・TXT 保存対応。"
url: "https://xingzuoshe.cn/ja/development/uuid-generator/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# UUID / NanoID ジェネレーター

> Web Crypto で UUID v4・時系列 RFC 9562 UUID v7・NanoID を一括生成。大文字・ハイフン除去・TXT 保存対応。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/uuid-generator/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. UUID v4 / UUID v7 / NanoID を選択。
2. 生成数（1–50）・大文字・ハイフン除去を設定。
3. 個別コピー、一括コピー、または .txt 保存します。

## ダウンロードと制限事項

外部ダウンロード不要。

## UUID v4 / v7 / NanoID 比較

| 形式 | 特徴 | 用途 |
| --- | --- | --- |
| UUID v4 | 122 ビット乱数 | 汎用分散 ID |
| UUID v7 (RFC 9562) | ミリ秒タイムスタンプ＋乱数 | DB 主キー（時系列順で高速） |
| NanoID | 21 文字 URL セーフ | 短縮 ID・フロントエンドキー |

## よくある質問

### UUID v7 のメリットは？

時系列順になるため RDB の B-Tree インデックス効率が向上します。

### 乱数の安全性は？

Web Crypto の crypto.getRandomValues でローカル生成します。

### ハイフン除去や一括保存はできますか？

はい、オプション切替と .txt ダウンロードに対応しています。

## 関連ツール

- [強力パスワード生成](https://xingzuoshe.cn/ja/development/password-uuid.md): 暗号学的乱数（Web Crypto）で高エントロピーパスワードを一括生成。文字種・紛らわしい文字除外・強度メーター付き。
- [Base64 エンコード・Data URI 変換](https://xingzuoshe.cn/ja/development/encode-hash.md): 外部依存ゼロで UTF-8 テキストの Base64 / URL-Safe 変換と任意ファイルの Data URI 生成をローカル実行。
- [SHA ハッシュ・ファイルチェックサム](https://xingzuoshe.cn/ja/development/hash-generator.md): Web Crypto API でテキストやローカルファイルの SHA-256/512/384/1 を同時計算し期待値と自動照合。
