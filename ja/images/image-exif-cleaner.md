---
title: "EXIF メタデータ確認・削除"
description: "写真のカメラ情報・撮影日時・GPS 位置情報を確認し、JPEG は無劣化で一括削除できます。"
url: "https://xingzuoshe.cn/ja/images/image-exif-cleaner/"
lang: "ja"
category: "画像"
price: "Free"
privacy: "Browser-local, zero upload"
---

# EXIF メタデータ確認・削除

> 写真のカメラ情報・撮影日時・GPS 位置情報を確認し、JPEG は無劣化で一括削除できます。

- **オンラインツール**: https://xingzuoshe.cn/ja/images/image-exif-cleaner/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 最大 30 枚の写真を追加して EXIF・GPS を確認します。
2. 「メタデータを削除」をクリックします。
3. クリーン画像を個別または ZIP で保存します。

## ダウンロードと制限事項

JPEG は APP/COM セグメントを無劣化削除。初回に exifr を読み込みます。

## 形式別処理

| 形式 | 方式 | 画質 |
| --- | --- | --- |
| JPEG | APP/COM 削除 | 無劣化 |
| その他 | Canvas 再書き出し | クリーン |

## よくある質問

### なぜ EXIF 削除が必要？

GPS 座標や撮影日時が露出するのを防ぎます。

### JPEG の画質は落ちますか？

再圧縮しないため劣化しません。

### GPS 確認方法は？

削除前に警告バッジが表示されます。

## 関連ツール

- [EXIF メタデータ抽出・解析](https://xingzuoshe.cn/ja/images/exif-viewer.md): 写真の EXIF 情報、カメラ・レンズ・露出設定、GPS 座標（10進数／度分秒）、IPTC/XMP/ICC をブラウザ内で詳細抽出し、検索・JSON/CSV 出力できます。
- [画像モザイク・ぼかし](https://xingzuoshe.cn/ja/images/image-mosaic.md): ドラッグ範囲選択でモザイク・ガウスぼかし・黒塗りをローカル適用。元に戻す・原本比較対応。
- [画像一括圧縮・リサイズ](https://xingzuoshe.cn/ja/images/image-compressor.md): JPG・PNG・WebP・HEIC 画像を品質・最大辺・目標 KB でローカル圧縮し、ZIP でまとめて保存できます。
