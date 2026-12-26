---
title: "WCAG コントラスト判定"
description: "依存ゼロで文字色と背景色の WCAG 2.1 AA/AAA 適合判定と HEX/RGB/HSL/OKLCH 変換を実行。"
url: "https://xingzuoshe.cn/ja/development/color-contrast/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# WCAG コントラスト判定

> 依存ゼロで文字色と背景色の WCAG 2.1 AA/AAA 適合判定と HEX/RGB/HSL/OKLCH 変換を実行。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/color-contrast/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 文字色と背景色を選択（入替可）。
2. コントラスト比と AA/AAA 判定を確認。
3. RGB/HSL/OKLCH 値を確認。

## ダウンロードと制限事項

外部依存ゼロ。

## WCAG 2.1 基準

| 等級 | 通常文字 (≥) | 大文字 (≥) |
| --- | --- | --- |
| AA | 4.5 : 1 | 3.0 : 1 |
| AAA | 7.0 : 1 | 4.5 : 1 |

## よくある質問

### 大文字の基準は？

通常 24px 以上、太字 18.66px 以上。

### OKLCH 表示は？

RGB・HSL・OKLCH を同時表示。

### オフライン対応？

はい、外部依存ゼロ。

## 関連ツール

- [カラーピッカー・配色パレット・色階調ジェネレーター](https://xingzuoshe.cn/ja/development/color-palette-generator.md): HEX / RGB / HSL / OKLCH / CMYK のリアルタイム相互変換、5 種類の配色ハーモニー、WCAG コントラスト比付き Tailwind 50〜950 スケール生成と CSS/JSON コピーに対応。
- [画像カラーピッカー＆パレット](https://xingzuoshe.cn/ja/images/image-color-picker.md): 依存関係ゼロで主要カラーパレット抽出とピクセルスポイト。HEX / RGB / HSL / OKLCH と CSS 変数に対応。
- [CSS グラデ・影・ガラス生成](https://xingzuoshe.cn/ja/development/css-generator.md): グラデーション・box-shadow・すりガラス backdrop-filter をリアルタイム確認して CSS をコピー。
