---
title: "EXIF メタデータ抽出・解析"
description: "写真の EXIF 情報、カメラ・レンズ・露出設定、GPS 座標（10進数／度分秒）、IPTC/XMP/ICC をブラウザ内で詳細抽出し、検索・JSON/CSV 出力できます。"
url: "https://xingzuoshe.cn/ja/images/exif-viewer/"
lang: "ja"
category: "画像"
price: "Free"
privacy: "Browser-local, zero upload"
---

# EXIF メタデータ抽出・解析

> 写真の EXIF 情報、カメラ・レンズ・露出設定、GPS 座標（10進数／度分秒）、IPTC/XMP/ICC をブラウザ内で詳細抽出し、検索・JSON/CSV 出力できます。

- **オンラインツール**: https://xingzuoshe.cn/ja/images/exif-viewer/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 最大 30 枚の写真をドラッグ＆ドロップ、選択または Ctrl+V 貼り付けします（「サンプル写真を読み込む」で即確認も可能）。
2. カメラ・露出サマリーや GPS 座標・地図リンクを確認し、カテゴリ絞り込みやキーワード検索で全タグを閲覧します。
3. 個別タグや撮影パラメータ要約をコピー、または単体 JSON/CSV・複数枚の一括サマリー CSV をダウンロードします。

## ダウンロードと制限事項

JPG、HEIC/HEIF、TIFF、PNG、WebP、AVIF（各 50 MB まで）に対応。初回のみ jsDelivr から exifr を読み込み、画像は一切送信しません。

## 画像形式ごとのメタデータ対応状況

| 画像形式 | 抽出可能な情報 | 補足 |
| --- | --- | --- |
| JPEG / JPG | EXIF・GPS・IPTC・XMP・ICC・埋め込みサムネイル | カメラやスマホの元写真で最も多くの情報を保持 |
| HEIC / HEIF | EXIF・GPS・XMP・ICC | iPhone の標準写真形式をブラウザ内で直接解析 |
| TIFF / PNG / WebP / AVIF | EXIF・IHDR・XMP・ICC | SNS 経由画像やスクショは EXIF が削除されていることが多い |

## よくある質問

### カメラ情報や GPS が表示されない写真があるのはなぜですか？

SNS やチャットアプリで送信した画像、スクリーンショットは保存時に EXIF や位置情報が自動削除されるためです。元ファイルでお試しください。

### 写真や GPS 座標がサーバーに送信されることはありますか？

ありません。exifr を用いてすべてブラウザ内のメモリで解析されるため、画像も位置情報も外部に送信されません。

### EXIF 削除ツールとの違いは何ですか？

本ツールは全タグの詳細閲覧・検索・JSON/CSV 出力に特化しています。共有前に位置情報などを無劣化削除したい場合は「EXIF 削除」ツールをご利用ください。

## 関連ツール

- [EXIF メタデータ確認・削除](https://xingzuoshe.cn/ja/images/image-exif-cleaner.md): 写真のカメラ情報・撮影日時・GPS 位置情報を確認し、JPEG は無劣化で一括削除できます。
- [画像形式を変換](https://xingzuoshe.cn/ja/images/image-format-converter.md): 写真やグラフィックをJPG、PNG、またはWebPに変換し、品質を調整して結果をプレビューします。
- [画像一括圧縮・リサイズ](https://xingzuoshe.cn/ja/images/image-compressor.md): JPG・PNG・WebP・HEIC 画像を品質・最大辺・目標 KB でローカル圧縮し、ZIP でまとめて保存できます。
