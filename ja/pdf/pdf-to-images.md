---
title: "PDFを画像に変換"
description: "ブラウザー内でPDFのページをPNG・JPG・WebP画像として書き出し、ページ指定やZIP一括ダウンロードができます。"
url: "https://xingzuoshe.cn/ja/pdf/pdf-to-images/"
lang: "ja"
category: "PDF"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDFを画像に変換

> ブラウザー内でPDFのページをPNG・JPG・WebP画像として書き出し、ページ指定やZIP一括ダウンロードができます。

- **オンラインツール**: https://xingzuoshe.cn/ja/pdf/pdf-to-images/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 最大100 MB、50ページ以内のPDFを選択します。
2. 出力形式（PNG/JPG/WebP）、解像度倍率（1×/1.5×/2×）、任意のページ範囲を選びます。
3. 変換を開始し、各ページの画像または一括ZIPをダウンロードします。

## ダウンロードと制限事項

メモリ保護のため長辺は最大4,096ピクセルに制限されます。JPGは透過部分を白で塗ります。暗号化PDFは事前に解除してください。

## 出力形式と解像度倍率の比較

| オプション | 画質と容量 | おすすめの用途 |
| --- | --- | --- |
| PNG（可逆） | 文字の輪郭がシャープで劣化なし・容量大きめ | 資料、表、OCR入力、印刷用 |
| JPG（品質90%） | 白背景で軽量ファイル | 写真中心のPDFや共有用 |
| WebP（品質90%） | 画質と軽さのバランスが良い | Web掲載やプレビュー用 |
| 1× / 1.5× / 2× | 72 DPI基準・長辺最大4,096 px制限 | 画面確認は1×〜1.5×、細部は2× |

## よくある質問

### 一部のページだけ指定して画像化できますか？

はい。1-3, 5, 8-10 のように指定でき、重複排除と昇順ソートを自動で行います。

### 長辺が4,096ピクセルに制限される理由は？

大きな図面やポスターでブラウザーのメモリ不足を防ぐためです。

### PDFのアップロードやAIモデルは必要ですか？

不要です。PDF.jsとfflateのみでローカル描画・ZIP化します。

## 関連ツール

- [画像から PDF](https://xingzuoshe.cn/ja/pdf/images-to-pdf.md): JPG・PNG・WebP・HEIC 画像をブラウザ内で並び替えて 1 つの PDF にまとめます（A4・Letter・自動サイズ対応）。
- [PDF 結合](https://xingzuoshe.cn/ja/pdf/pdf-merge-split.md): 最大 30 件の PDF をドラッグ並び替えでブラウザ内ローカル結合。サーバー送信なし。
- [画像形式を変換](https://xingzuoshe.cn/ja/images/image-format-converter.md): 写真やグラフィックをJPG、PNG、またはWebPに変換し、品質を調整して結果をプレビューします。
