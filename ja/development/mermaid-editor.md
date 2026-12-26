---
title: "Mermaid 図表エディター"
description: "フローチャート・シーケンス・クラス・ER・ガント図をローカル作成し、SVG / 2x PNG で出力。"
url: "https://xingzuoshe.cn/ja/development/mermaid-editor/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Mermaid 図表エディター

> フローチャート・シーケンス・クラス・ER・ガント図をローカル作成し、SVG / 2x PNG で出力。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/mermaid-editor/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. テンプレートを選ぶか Mermaid 構文を入力。
2. テーマを切り替えて確認。
3. SVG または 2x PNG で保存。

## ダウンロードと制限事項

jsDelivr から Mermaid 11 を strict モードで読み込みます。

## 出力形式

| 形式 | 強み | 用途 |
| --- | --- | --- |
| SVG | 劣化なしベクター | ドキュメント・ブログ |
| PNG (2x) | 高精細画像 | スライド・共有 |

## よくある質問

### 安全に描画されますか？

はい。strict モードと DOMParser を使用します。

### テンプレートは？

フロー・シーケンス・クラス・ER・ガント図を内蔵。

### 送信されますか？

いいえ、ローカルのみです。

## 関連ツール

- [Markdown プレビュー・出力](https://xingzuoshe.cn/ja/development/markdown-preview.md): DOMPurify 無害化つきの 2 ペイン編集、HTML/.md 出力、PDF 印刷に対応。
- [お絵かきボード＆注釈](https://xingzuoshe.cn/ja/images/sketch-board.md): 依存関係ゼロの軽量ベクターキャンバス。ペン・直線・矢印・図形・テキスト・消しゴムを PNG/SVG 出力。
- [LaTeX 数式エディター](https://xingzuoshe.cn/ja/office/latex-formula-editor.md): 分数・根号・総和・積分・行列のクイック挿入付きでリアルタイム描画し、透過 PNG / SVG 出力。
