---
title: "カラーピッカー・配色パレット・色階調ジェネレーター"
description: "HEX / RGB / HSL / OKLCH / CMYK のリアルタイム相互変換、5 種類の配色ハーモニー、WCAG コントラスト比付き Tailwind 50〜950 スケール生成と CSS/JSON コピーに対応。"
url: "https://xingzuoshe.cn/ja/development/color-palette-generator/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# カラーピッカー・配色パレット・色階調ジェネレーター

> HEX / RGB / HSL / OKLCH / CMYK のリアルタイム相互変換、5 種類の配色ハーモニー、WCAG コントラスト比付き Tailwind 50〜950 スケール生成と CSS/JSON コピーに対応。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/color-palette-generator/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. カラーピッカー、色コード入力、画面スポイト、または「ランダム配色」で基準色を選ぶと、HEX・RGB・HSL・OKLCH・CMYK が連動表示されます。
2. 補色・類似色・トライアド・スプリット補色・モノクロの配色パレットを確認し、各色チップをクリックして HEX をコピーします。
3. 50〜950 のシェード一覧で白黒文字の WCAG コントラストを確認し、:root CSS 変数・Tailwind 設定・JSON をワンクリックでコピーできます。

## ダウンロードと制限事項

外部依存ゼロ・完全ローカル計算。画面スポイト（EyeDropper API）は主にデスクトップ版 Chrome / Edge で利用できます。

## 対応色空間・配色ハーモニーとコード出力

| 機能 | 出力内容 | 用途 |
| --- | --- | --- |
| 5 種のカラーモデル | HEX・RGB・HSL・OKLCH・CMYK をリアルタイム同期 | Web CSS・最新 OKLCH 設計・印刷用目安 |
| 5 種の配色パレット | 補色・類似色・トライアド・スプリット補色・モノクロ | ブランドカラーや UI アクセントの選定 |
| Tailwind 50〜950 | 11 段階シェード＋白/黒文字 WCAG コントラスト比 | アクセシブルな配色トークン設計 |
| ワンクリック出力 | :root CSS 変数・Tailwind 設定・JSON コピー | そのまま開発プロジェクトへ貼り付け可能 |

## よくある質問

### HEX や HSL に加えて OKLCH を搭載している理由は？

OKLCH は人間の視覚に均一な現代的 CSS 色空間で、同じ明度 L でも色相間の明るさバランスが崩れにくく、整った UI カラーパレットを作りやすいためです。

### 50〜950 の各色カードにあるコントラスト比は何を示しますか？

WCAG 2.1 に基づく白文字・黒文字それぞれのコントラスト比です。AA 基準（4.5:1 以上）を満たす文字色を一目で判断できます。

### 画面スポイトボタンが使えないブラウザがあるのはなぜですか？

画面スポイトは EyeDropper API を利用しており、現在は主にデスクトップ版 Chrome / Edge などの Chromium 系ブラウザで対応しています。通常のカラーピッカーは全環境で使えます。

## 関連ツール

- [WCAG コントラスト判定](https://xingzuoshe.cn/ja/development/color-contrast.md): 依存ゼロで文字色と背景色の WCAG 2.1 AA/AAA 適合判定と HEX/RGB/HSL/OKLCH 変換を実行。
- [画像カラーピッカー＆パレット](https://xingzuoshe.cn/ja/images/image-color-picker.md): 依存関係ゼロで主要カラーパレット抽出とピクセルスポイト。HEX / RGB / HSL / OKLCH と CSS 変数に対応。
- [CSS グラデ・影・ガラス生成](https://xingzuoshe.cn/ja/development/css-generator.md): グラデーション・box-shadow・すりガラス backdrop-filter をリアルタイム確認して CSS をコピー。
