---
title: "SHA ハッシュ・ファイルチェックサム"
description: "Web Crypto API でテキストやローカルファイルの SHA-256/512/384/1 を同時計算し期待値と自動照合。"
url: "https://xingzuoshe.cn/ja/development/hash-generator/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# SHA ハッシュ・ファイルチェックサム

> Web Crypto API でテキストやローカルファイルの SHA-256/512/384/1 を同時計算し期待値と自動照合。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/hash-generator/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. テキスト入力またはファイルをドロップして 4 種の SHA を同時計算。
2. 大文字切替・ワンクリックコピー対応。
3. 下部に期待ハッシュを貼り付けて一致判定できます。

## ダウンロードと制限事項

外部ダウンロード不要。ファイルは外部送信されません。

## 4 種の SHA アルゴリズム比較

| 方式 | 16 進長 | 用途 |
| --- | --- | --- |
| SHA-256 | 64 文字 | 標準チェックサム・配布物検証 |
| SHA-512 / 384 | 128 / 96 文字 | 高強度整合性検証 |
| SHA-1 | 40 文字 | 旧システム互換用途 |

## よくある質問

### ファイルは送信されますか？

いいえ、Web Crypto API でローカル計算されます。

### 公式ハッシュと照合するには？

下部の期待値欄に貼り付けると一致行が緑色で強調されます。

### 大文字出力はできますか？

はい、上部の「大文字」チェックで即時切替できます。

## 関連ツール

- [Base64 エンコード・Data URI 変換](https://xingzuoshe.cn/ja/development/encode-hash.md): 外部依存ゼロで UTF-8 テキストの Base64 / URL-Safe 変換と任意ファイルの Data URI 生成をローカル実行。
- [強力パスワード生成](https://xingzuoshe.cn/ja/development/password-uuid.md): 暗号学的乱数（Web Crypto）で高エントロピーパスワードを一括生成。文字種・紛らわしい文字除外・強度メーター付き。
- [JWT トークンデコーダー](https://xingzuoshe.cn/ja/development/jwt-decoder.md): JWT をローカルで色分け解析し、Header/Payload JSON と iat/nbf/exp 有効期限バッジを表示。
