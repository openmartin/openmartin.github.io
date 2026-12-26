---
title: "ローカル EPUB リーダー"
description: "DRM フリーの .epub をブラウザでローカル閲覧。表紙・目次、縦スクロール/単ページ/見開き切替、全文検索、しおり・引用メモ、5 種類のテーマ、読書進捗保存、全画面表示に対応。"
url: "https://xingzuoshe.cn/ja/office/epub-reader/"
lang: "ja"
category: "オフィス・ファイル"
price: "Free"
privacy: "Browser-local, zero upload"
---

# ローカル EPUB リーダー

> DRM フリーの .epub をブラウザでローカル閲覧。表紙・目次、縦スクロール/単ページ/見開き切替、全文検索、しおり・引用メモ、5 種類のテーマ、読書進捗保存、全画面表示に対応。

- **オンラインツール**: https://xingzuoshe.cn/ja/office/epub-reader/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. DRM フリーの .epub ファイルをドロップするか、「サンプル本を読む」で動作を確認します。
2. 上部の「Aa 表示設定」で縦スクロール・単ページ・見開き 2 ページ、5 テーマ・書体・文字サイズを調整でき、F キーで全画面表示に切り替えられます。
3. 目次フィルタや全文検索、テキスト選択からの引用しおり保存（.md 出力対応）・TXT 出力が可能で、読書位置はブラウザに自動保存されます。

## ダウンロードと制限事項

必要に応じて jsDelivr から fflate と DOMPurify を読み込み、すべての解析をブラウザ内で完結します（非暗号化・DRM フリーの EPUB 2/3 のみ対応）。

## 機能

| 項目 | 選択肢 | 備考 |
| --- | --- | --- |
| テーマ | ライト / セピア / ダーク | 文字・行間調整 |
| TXT 出力 | 本章 / 全編 | HTML 除去 |

## よくある質問

### DRM 付き本は？

非対応です。DRM フリー EPUB 2/3 のみ。

### 安全ですか？

DOMPurify で無害化して表示します。

### キーボード操作？

左右矢印キーで章移動できます。

## 関連ツール

- [Word (.docx) → Markdown](https://xingzuoshe.cn/ja/office/docx-to-markdown.md): .docx をローカルで Markdown・テキストへ変換し、DOMPurify で安全にプレビュー。
- [PDF テキスト抽出](https://xingzuoshe.cn/ja/pdf/pdf-extract-text.md): AI モデル不要で電子 PDF のテキストを即座に抽出し、文字数集計と TXT 保存ができます。
- [Markdown プレビュー・出力](https://xingzuoshe.cn/ja/development/markdown-preview.md): DOMPurify 無害化つきの 2 ペイン編集、HTML/.md 出力、PDF 印刷に対応。
