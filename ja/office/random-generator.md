---
title: "乱数生成・サイコロ（ダイス）・コイントス"
description: "Web Crypto API の暗号論的乱数で重複なし乱数・抽選番号、TRPG 多面ダイス（D4〜D100・修正値付き）、1〜100 枚の公平なコイントス統計をブラウザ内で完結。"
url: "https://xingzuoshe.cn/ja/office/random-generator/"
lang: "ja"
category: "オフィス・ファイル"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 乱数生成・サイコロ（ダイス）・コイントス

> Web Crypto API の暗号論的乱数で重複なし乱数・抽選番号、TRPG 多面ダイス（D4〜D100・修正値付き）、1〜100 枚の公平なコイントス統計をブラウザ内で完結。

- **オンラインツール**: https://xingzuoshe.cn/ja/office/random-generator/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 「乱数生成」で最小値・最大値・個数を指定し、重複なしや昇順ソートを選んで生成・コピーできます。
2. 「サイコロ」で D4〜D100 の面数・個数・加減算修正を設定し、出目一覧・合計・履歴を確認します。
3. 「コイントス」で 1〜100 枚をまとめて投げ、表・裏の回数と割合を自動集計します。

## ダウンロードと制限事項

外部依存ゼロ。ブラウザ標準の crypto.getRandomValues と棄却サンプリングにより、剰余の偏りがない公平な乱数を生成します。

## Web Crypto 採用の 3 つのランダムツール

| ツール | 主な設定 | 公平性の仕組み |
| --- | --- | --- |
| 乱数生成 | 任意の整数範囲、1〜1000 個、重複なし・昇順ソート | crypto.getRandomValues + 棄却サンプリングで偏りを排除 |
| サイコロ（ダイス） | D4〜D100、1〜50 個、加減算修正値、履歴保存 | ダイスごとに暗号論的乱数を独立生成 |
| コイントス | 1〜100 枚一括投げ、表・裏の回数と割合統計 | 完全 50/50 の公平判定で確率実験や意思決定に最適 |

## よくある質問

### なぜ Math.random() ではなく Web Crypto API を使うのですか？

crypto.getRandomValues() は OS の暗号論的乱数生成器を利用し、さらに棄却サンプリングと組み合わせることで剰余計算特有のわずかな偏りも排除できるためです。

### 「重複なし」にした場合、最大いくつ生成できますか？

「最大値 − 最小値 + 1」個までです。範囲を超える個数を指定すると即座にエラーを表示します。

### TRPG の 2d20+5 や 4d6 はどう振りますか？

「サイコロ」タブで D20 や D6 を選び、個数と修正値（+5 など）を入力して振ると、各出目・素の合計・修正後合計が一覧表示されます。

## 関連ツール

- [ランダムルーレット＆組分け](https://xingzuoshe.cn/ja/office/random-picker.md): crypto.getRandomValues を用いた公平な抽選ルーレットとチーム組分け。
- [強力パスワード生成](https://xingzuoshe.cn/ja/development/password-uuid.md): 暗号学的乱数（Web Crypto）で高エントロピーパスワードを一括生成。文字種・紛らわしい文字除外・強度メーター付き。
- [UUID / NanoID ジェネレーター](https://xingzuoshe.cn/ja/development/uuid-generator.md): Web Crypto で UUID v4・時系列 RFC 9562 UUID v7・NanoID を一括生成。大文字・ハイフン除去・TXT 保存対応。
