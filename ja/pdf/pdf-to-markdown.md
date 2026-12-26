---
title: "PDFをMarkdownに変換"
description: "PDF内の文字と表を認識し、ページごとに原本と見比べながらMarkdownを確認できます。検出した画像も書き出せます。"
url: "https://xingzuoshe.cn/ja/pdf/pdf-to-markdown/"
lang: "ja"
category: "PDF"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDFをMarkdownに変換

> PDF内の文字と表を認識し、ページごとに原本と見比べながらMarkdownを確認できます。検出した画像も書き出せます。

- **オンラインツール**: https://xingzuoshe.cn/ja/pdf/pdf-to-markdown/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 100 MB、50ページ以内のPDFを選び、原本をプレビューします。
2. 変換を開始します。処理が終わったページから確認できます。スマートフォンではPDFとMarkdownの表示を切り替えられます。
3. 変換結果を確認します。ページ単位または全文をコピーでき、Markdown単体や画像入りのZIPもダウンロードできます。

## ダウンロードと制限事項

数式は変換されません。Markdownの表ではセルの結合を保持できません。段組み、複雑なレイアウト、低解像度のスキャンは結果を確認してください。暗号化されたPDFは事前に保護を解除してください。

## 書き出し方法とモデル構成の比較

| オプション / 構成 | 出力内容・容量目安 | 向いている用途 |
| --- | --- | --- |
| このページ / 全文をコピー | プレーンなMarkdownをクリップボードに即コピー | メモアプリ、エディタ、AIチャットへの素早い貼り付け |
| Markdown (.md) ダウンロード | 見出し・段落・表を含む単一Markdownファイル | Obsidian、Notion、Gitリポジトリでのナレッジ整理 |
| Markdownと画像 (ZIP) | 相対パスでPNG画像を参照するZIP（画像なし時は.mdのみ） | 図版を含むPDFの完全なオフライン保存 |
| レイアウト・OCRモデル | Docling Heron INT8 (約68.5 MB) + PP-OCRv6 (約31.2 MB) | 通常ページ用。表を検出した時のみTableFormer (約381.5 MB) を取得 |

## よくある質問

### スキャンされた画像PDFでもMarkdownに変換できますか？

はい。ページごとにレイアウト解析とOCRを行うため、テキストPDFだけでなくスキャンPDFも変換できます。不鮮明なスキャンや段組み文書は原本プレビューと見比べて確認してください。

### 数式が抜ける・結合セルが崩れるのはなぜですか？

数式はスキップされ、標準Markdownの表仕様では結合セルを表現できません。複雑な表が中心の場合はスクリーンショットから「画像から表を抽出」でExcel出力するのがおすすめです。

### ZIPを解凍したのに画像が表示されない場合は？

MarkdownはZIP内の相対パスでPNG画像を参照しています。.mdファイルだけを移動せず、フォルダー構造ごと解凍してください。

### パスワード付きPDFは変換できますか？

いいえ。あらかじめPDFビューアーで暗号化・パスワード保護を解除してから読み込んでください。

## 関連ツール

- [PDF テキスト抽出](https://xingzuoshe.cn/ja/pdf/pdf-extract-text.md): AI モデル不要で電子 PDF のテキストを即座に抽出し、文字数集計と TXT 保存ができます。
- [PDFを画像に変換](https://xingzuoshe.cn/ja/pdf/pdf-to-images.md): ブラウザー内でPDFのページをPNG・JPG・WebP画像として書き出し、ページ指定やZIP一括ダウンロードができます。
- [画像から表を抽出](https://xingzuoshe.cn/ja/images/image-to-table.md): 画像から編集できる表を抽出し、Excel、Markdown、CSV、または表構造を含むJSONで書き出します。
