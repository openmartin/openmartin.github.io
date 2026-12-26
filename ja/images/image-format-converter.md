---
title: "画像形式を変換"
description: "写真やグラフィックをJPG、PNG、またはWebPに変換し、品質を調整して結果をプレビューします。"
url: "https://xingzuoshe.cn/ja/images/image-format-converter/"
lang: "ja"
category: "画像"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 画像形式を変換

> 写真やグラフィックをJPG、PNG、またはWebPに変換し、品質を調整して結果をプレビューします。

- **オンラインツール**: https://xingzuoshe.cn/ja/images/image-format-converter/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 最大50MBの画像を選択してください。
2. 出力形式と品質を選択してください。
3. 変換後の画像をプレビューしてダウンロードしてください。

## ダウンロードと制限事項

アニメーション画像は最初のフレームのみエクスポートされます。JPGでは透明部分が白に置き換わります。出力にはEXIFメタデータがありません。入力の最大サイズは40メガピクセルです。

## 対応入力・出力形式の仕様比較

| 形式 | 対応方向 | 透過・アニメーション・メタデータ |
| --- | --- | --- |
| JPG / JPEG | 入力・出力 | 透過非対応（透過部分は白で塗りつぶし）。品質80%/90%/100%を選択可能 |
| PNG | 入力・出力 | 可逆圧縮で透過を完全保持。ロゴ・スクリーンショット向け |
| WebP | 入力・出力 | 透過を保ちつつ軽量化。アニメーションWebPは先頭フレームのみ |
| HEIC / HEIF / AVIF / TIFF / GIF | 入力変換 | HEIC/HEIFは必要に応じてデコーダーを取得。GIF/TIFFは先頭フレーム・1ページ目のみ |

## よくある質問

### iPhoneのHEIC / HEIF写真をJPGに変換できますか？

はい。.heic / .heif画像を選んで出力形式をJPGにするだけで変換できます。軽量なデコーダーのみ読み込み、大規模なAIモデルは不要です。

### 透過PNGをJPGに変換すると背景が白くなるのはなぜですか？

JPG形式は透過情報を保持できないため、透明領域を白で補完します。透過を維持したい場合はPNGまたはWebPを選んでください。

### 変換後の画像にEXIFやGPS位置情報は残りますか？

残りません。写真の向きは自動補正され、プライバシー保護のためEXIFメタデータは削除されます（最大50 MB・4,000万画素）。

## 関連ツール

- [画像一括圧縮・リサイズ](https://xingzuoshe.cn/ja/images/image-compressor.md): JPG・PNG・WebP・HEIC 画像を品質・最大辺・目標 KB でローカル圧縮し、ZIP でまとめて保存できます。
- [EXIF メタデータ確認・削除](https://xingzuoshe.cn/ja/images/image-exif-cleaner.md): 写真のカメラ情報・撮影日時・GPS 位置情報を確認し、JPEG は無劣化で一括削除できます。
- [SVG 最適化・圧縮](https://xingzuoshe.cn/ja/images/svg-optimizer.md): SVG コードのコメントや不要属性をローカルで削除・圧縮し、小数精度と削減率をリアルタイム確認。
