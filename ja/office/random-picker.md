---
title: "ランダムルーレット＆組分け"
description: "crypto.getRandomValues を用いた公平な抽選ルーレットとチーム組分け。"
url: "https://xingzuoshe.cn/ja/office/random-picker/"
lang: "ja"
category: "オフィス・ファイル"
price: "Free"
privacy: "Browser-local, zero upload"
---

# ランダムルーレット＆組分け

> crypto.getRandomValues を用いた公平な抽選ルーレットとチーム組分け。

- **オンラインツール**: https://xingzuoshe.cn/ja/office/random-picker/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 1 行 1 件で最大 60 件入力。
2. ルーレットを回して抽選。
3. またはグループ数を指定して組分け。

## ダウンロードと制限事項

外部依存ゼロ。

## 機能

| モード | 乱数 | 上限 |
| --- | --- | --- |
| ルーレット | crypto.getRandomValues | 最大60件 |
| 組分け | Fisher-Yates | 2〜20組 |

## よくある質問

### オンラインルーレットの抽選は本当に公平ですか？

はい。ブラウザの暗号論的乱数（crypto.getRandomValues）を使用しているため、偏りのない公平な抽選とチーム組分けが可能です。

### 何件まで項目を登録してルーレットを回せますか？

1 行に 1 項目で最大 60 件まで登録でき、抽選ルーレットにも指定グループ数でのランダム組分けにも使えます。

### 入力した名前リストは保存・送信されますか？

いいえ。登録不要・完全ローカル実行のため、リストが外部サーバーへ送信されることはありません。

## 関連ツール

- [乱数生成・サイコロ（ダイス）・コイントス](https://xingzuoshe.cn/ja/office/random-generator.md): Web Crypto API の暗号論的乱数で重複なし乱数・抽選番号、TRPG 多面ダイス（D4〜D100・修正値付き）、1〜100 枚の公平なコイントス統計をブラウザ内で完結。
- [ポモドーロ集中タイマー](https://xingzuoshe.cn/ja/office/pomodoro-timer.md): 依存なしのローカル集中タイマー。集中・短い休憩・長い休憩の自動サイクル、タブタイトル表示、今日のタスクリスト、日次統計、ブラウザ全画面に対応。
- [割り勘＆精算計算機](https://xingzuoshe.cn/ja/office/expense-splitter.md): 整数セント計算と最小送金回数アルゴリズムでグループ出費を精算。CSV / JSON 下書き対応。
