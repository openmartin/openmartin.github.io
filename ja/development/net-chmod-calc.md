---
title: "IPv4 CIDR サブネット計算機"
description: "ネットワーク・ブロードキャスト・サブネットマスク・ワイルドカード・利用可能ホスト範囲・2 進マスクをローカル算出。"
url: "https://xingzuoshe.cn/ja/development/net-chmod-calc/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# IPv4 CIDR サブネット計算機

> ネットワーク・ブロードキャスト・サブネットマスク・ワイルドカード・利用可能ホスト範囲・2 進マスクをローカル算出。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/net-chmod-calc/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 192.168.10.42/24 などの CIDR を入力、またはプリセットを選択。
2. ネットワーク・ホスト範囲・2 進マスクを即確認。
3. 任意のカードをクリックしてコピーできます。

## ダウンロードと制限事項

外部ダウンロード不要。IPv4 /0〜/32 対応。

## 定番 chmod

| 8進数 | 記号 | 用途 |
| --- | --- | --- |
| 755 | rwxr-xr-x | ディレクトリ・実行ファイル |
| 644 | rw-r--r-- | 一般ファイル・設定 |

## よくある質問

### サブネットマスクや利用可能 IP 範囲の計算方法は？

192.168.10.42/24 のような IPv4 CIDR を入力するか /24・/20・/28 プリセットを押すだけで、ネットワーク・ブロードキャスト・マスク・ワイルドカード・2 進数表記を即表示します。

### /31 や /32 のホスト数はどう計算されますか？

RFC 3021 に準拠し、ポイントツーポイントの /31 は 2 ホスト、単一ホストルートの /32 は 1 ホストとして算出します。

### 計算結果はワンクリックでコピーできますか？

はい。各結果カードをクリックするだけでクリップボードへコピーでき、外部送信なしの完全ローカル動作です。

## 関連ツール

- [Linux chmod 権限計算機](https://xingzuoshe.cn/ja/development/chmod-calculator.md): Owner/Group/Other の R/W/X チェックボックスと 8 進数（755/644）・記号表記を双方向変換しコマンドコピー。
- [進数変換ツール (BigInt 2–36 進数)](https://xingzuoshe.cn/ja/office/base-converter.md): BigInt により任意桁の整数を 2〜36 進数で誤差なく相互変換。BIN/OCT/DEC/HEX/BASE32/BASE36 を同時表示。
- [cURL コード変換](https://xingzuoshe.cn/ja/development/curl-converter.md): cURL コマンドを JavaScript fetch・Python requests・Go net/http・Java HttpClient に変換。
