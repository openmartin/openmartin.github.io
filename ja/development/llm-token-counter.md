---
title: "LLM トークン数＆RAG 分割"
description: "依存ゼロでトークン数を推定し、GPT/Claude/Gemini コンテキスト使用率と RAG チャンク分割をプレビュー。"
url: "https://xingzuoshe.cn/ja/development/llm-token-counter/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# LLM トークン数＆RAG 分割

> 依存ゼロでトークン数を推定し、GPT/Claude/Gemini コンテキスト使用率と RAG チャンク分割をプレビュー。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/llm-token-counter/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. プロンプトや文書を貼り付け。
2. 各モデルの枠使用率を比較。
3. チャンクサイズと重複を調整。

## ダウンロードと制限事項

外部依存ゼロ（BPE 近似推定）。

## コンテキスト上限比較

| モデル | 上限 | 備考 |
| --- | --- | --- |
| GPT-4o / o3 | 128K tokens | 近似推定 |
| Claude / Gemini | 200K / 1M tokens | 使用率バー |

## よくある質問

### 正確なトークン数ですか？

BPE に近い近似計算です（日本語約 1.15/文字）。

### RAG 重複の目安は？

チャンクサイズの 10〜20% が一般的です。

### プロンプトは送信されますか？

いいえ、ローカルのみです。

## 関連ツール

- [不可視文字チェック＆削除](https://xingzuoshe.cn/ja/development/invisible-chars.md): ゼロ幅スペース・BOM・NBSP・双方向制御文字をハイライト検出し、一括削除・引用符正規化。
- [テキスト差分比較](https://xingzuoshe.cn/ja/development/text-diff.md): 2つのテキストやコードの変更箇所をブラウザー内で即座に比較。並列・統合ビュー、行内ハイライト、パッチコピー対応。
- [Markdown プレビュー・出力](https://xingzuoshe.cn/ja/development/markdown-preview.md): DOMPurify 無害化つきの 2 ペイン編集、HTML/.md 出力、PDF 印刷に対応。
