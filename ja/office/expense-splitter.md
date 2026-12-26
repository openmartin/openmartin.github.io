---
title: "割り勘＆精算計算機"
description: "整数セント計算と最小送金回数アルゴリズムでグループ出費を精算。CSV / JSON 下書き対応。"
url: "https://xingzuoshe.cn/ja/office/expense-splitter/"
lang: "ja"
category: "オフィス・ファイル"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 割り勘＆精算計算機

> 整数セント計算と最小送金回数アルゴリズムでグループ出費を精算。CSV / JSON 下書き対応。

- **オンラインツール**: https://xingzuoshe.cn/ja/office/expense-splitter/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 通貨とメンバーを設定。
2. 立替項目・支払者・対象者を追加。
3. 精算案をコピーまたは CSV/JSON 出力。

## ダウンロードと制限事項

外部依存ゼロ。

## 計算方式

| 特徴 | 内容 | 効果 |
| --- | --- | --- |
| 整数セント計算 | 小数誤差ゼロ | 差額合計 = 0 |
| 最小送金回数 | 貪欲マッチング | 精算回数を削減 |

## よくある質問

### 不参加メンバーを除く？

支出追加時にチェックを外せます。

### 後日続きを編集？

JSON 下書きを保存・読込できます。

### 通貨は？

¥/$/€/£/R$ に対応。

## 関連ツール

- [請求書・見積書ジェネレーター](https://xingzuoshe.cn/ja/office/invoice-generator.md): 税率・割引自動計算、JSON 下書き保存／読込、PDF 印刷対応の請求書作成ツール。
- [住宅ローン計算機](https://xingzuoshe.cn/ja/office/loan-interest.md): 元利均等と元金均等の毎月返済額・総利息差額を比較し、内訳グラフと返済予定表 CSV をローカル出力。
- [ランダムルーレット＆組分け](https://xingzuoshe.cn/ja/office/random-picker.md): crypto.getRandomValues を用いた公平な抽選ルーレットとチーム組分け。
