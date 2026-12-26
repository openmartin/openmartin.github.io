---
title: "PDF 分割・抽出"
description: "指定ページの抽出、範囲ごとの複数 PDF 分割、全ページ個別分割と ZIP 一括保存をローカル実行。"
url: "https://xingzuoshe.cn/ja/pdf/pdf-split/"
lang: "ja"
category: "PDF"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF 分割・抽出

> 指定ページの抽出、範囲ごとの複数 PDF 分割、全ページ個別分割と ZIP 一括保存をローカル実行。

- **オンラインツール**: https://xingzuoshe.cn/ja/pdf/pdf-split/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 100 MB 以下の PDF を 1 件読み込みページ数を確認します。
2. 抽出・範囲分割・1 ページずつ分割を選び、ページ範囲を入力します。
3. 分割を実行し、個別保存または ZIP で一括ダウンロードします。

## ダウンロードと制限事項

ローカルメモリ処理。初回のみ pdf-lib と fflate を読み込みます。

## 3 つの PDF 分割モード比較

| モード | 入力例 | 出力形式 |
| --- | --- | --- |
| 指定ページを抽出 | 1-3, 5 | 1 つの PDF に結合 |
| 範囲ごとに分割 | 1-3; 4-6; 7 | 範囲ごとの PDF + ZIP |
| 1 ページずつ分割 | 入力不要 | 全ページ個別 PDF + ZIP |

## よくある質問

### PDF はサーバーに送信されますか？

いいえ、すべての分割と ZIP 圧縮はブラウザ内メモリで完結します。

### パスワード付き PDF は分割できますか？

事前にパスワード保護を解除してから読み込んでください。

### 複数ファイルをまとめて保存できますか？

2 件以上生成されると ZIP 一括ダウンロードボタンが表示されます。

## 関連ツール

- [PDF 結合](https://xingzuoshe.cn/ja/pdf/pdf-merge-split.md): 最大 30 件の PDF をドラッグ並び替えでブラウザ内ローカル結合。サーバー送信なし。
- [PDF ページ整理](https://xingzuoshe.cn/ja/pdf/pdf-organizer.md): PDF の各ページをサムネイルで回転・並び替え・複製・削除し、ローカルで新しい PDF を書き出せます。
- [PDFを画像に変換](https://xingzuoshe.cn/ja/pdf/pdf-to-images.md): ブラウザー内でPDFのページをPNG・JPG・WebP画像として書き出し、ページ指定やZIP一括ダウンロードができます。
