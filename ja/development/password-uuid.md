---
title: "強力パスワード生成"
description: "暗号学的乱数（Web Crypto）で高エントロピーパスワードを一括生成。文字種・紛らわしい文字除外・強度メーター付き。"
url: "https://xingzuoshe.cn/ja/development/password-uuid/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 強力パスワード生成

> 暗号学的乱数（Web Crypto）で高エントロピーパスワードを一括生成。文字種・紛らわしい文字除外・強度メーター付き。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/password-uuid/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 長さ（8–64）と文字種、紛らわしい文字除外を設定。
2. エントロピー（bits）と強度ゲージを確認し生成数を調整。
3. 個別コピーまたはすべてコピーできます。

## ダウンロードと制限事項

外部ダウンロード不要。履歴は一切保存されません。

## 生成仕様

| 種別 | 特徴 | 用途 |
| --- | --- | --- |
| パスワード | エントロピー計算つき | アカウント |
| UUID v4 | 完全ランダム | 汎用 ID |
| UUID v7 | 時系列ソート対応 | DB 主キー |
| NanoID | URL セーフ短 ID | 短縮リンク |

## よくある質問

### 紛らわしい文字を除外する利点？

0/O・1/l/I の読み間違いを防げます。

### v7 と v4 の違いは？

v7 は先頭に時刻情報を含み DB インデックス向きです。

### 生成値は保存されますか？

いいえ。通信も保存もゼロです。

## 関連ツール

- [UUID / NanoID ジェネレーター](https://xingzuoshe.cn/ja/development/uuid-generator.md): Web Crypto で UUID v4・時系列 RFC 9562 UUID v7・NanoID を一括生成。大文字・ハイフン除去・TXT 保存対応。
- [SHA ハッシュ・ファイルチェックサム](https://xingzuoshe.cn/ja/development/hash-generator.md): Web Crypto API でテキストやローカルファイルの SHA-256/512/384/1 を同時計算し期待値と自動照合。
- [ランダムルーレット＆組分け](https://xingzuoshe.cn/ja/office/random-picker.md): crypto.getRandomValues を用いた公平な抽選ルーレットとチーム組分け。
