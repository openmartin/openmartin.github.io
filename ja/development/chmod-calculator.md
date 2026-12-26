---
title: "Linux chmod 権限計算機"
description: "Owner/Group/Other の R/W/X チェックボックスと 8 進数（755/644）・記号表記を双方向変換しコマンドコピー。"
url: "https://xingzuoshe.cn/ja/development/chmod-calculator/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Linux chmod 権限計算機

> Owner/Group/Other の R/W/X チェックボックスと 8 進数（755/644）・記号表記を双方向変換しコマンドコピー。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/chmod-calculator/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. R/W/X をチェックするか 8 進数を入力（またはプリセット選択）。
2. 記号表記と chmod コマンドを即確認。
3. ワンクリックでコマンドをコピーします。

## ダウンロードと制限事項

外部ダウンロード不要。000–777 標準権限対応。

## 定番 Linux chmod 権限一覧

| 8 進数 | 記号表記 | 主な用途 |
| --- | --- | --- |
| 755 | rwxr-xr-x | ディレクトリ・実行スクリプト |
| 644 | rw-r--r-- | 設定ファイル・通常ドキュメント |
| 600 / 400 | rw------- / r-------- | SSH 秘密鍵・機密ファイル |

## よくある質問

### 755 と 644 の違いは？

755 には実行権限 (x) が含まれディレクトリやスクリプト向け、644 は通常ファイル向けです。

### SSH 秘密鍵に 600 が必要な理由は？

他ユーザーから読める秘密鍵は OpenSSH が拒否するためです。

### 8 進数入力でチェックも連動しますか？

はい、双方向にリアルタイム同期されます。

## 関連ツール

- [IPv4 CIDR サブネット計算機](https://xingzuoshe.cn/ja/development/net-chmod-calc.md): ネットワーク・ブロードキャスト・サブネットマスク・ワイルドカード・利用可能ホスト範囲・2 進マスクをローカル算出。
- [.gitignore 生成器](https://xingzuoshe.cn/ja/development/gitignore-generator.md): 言語・フレームワーク・IDE・OS の 22 テンプレートを組み合わせ、重複ルールを自動除去して出力。
- [進数変換ツール (BigInt 2–36 進数)](https://xingzuoshe.cn/ja/office/base-converter.md): BigInt により任意桁の整数を 2〜36 進数で誤差なく相互変換。BIN/OCT/DEC/HEX/BASE32/BASE36 を同時表示。
