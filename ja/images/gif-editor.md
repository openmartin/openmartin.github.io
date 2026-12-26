---
title: "GIF 編集＆フレーム分解"
description: "FFmpeg WASM で GIF の速度変更・逆再生・リサイズ、または PNG 連番 ZIP への分解をローカル実行。"
url: "https://xingzuoshe.cn/ja/images/gif-editor/"
lang: "ja"
category: "画像"
price: "Free"
privacy: "Browser-local, zero upload"
---

# GIF 編集＆フレーム分解

> FFmpeg WASM で GIF の速度変更・逆再生・リサイズ、または PNG 連番 ZIP への分解をローカル実行。

- **オンラインツール**: https://xingzuoshe.cn/ja/images/gif-editor/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. GIF ファイルを選択。
2. 編集モードまたは PNG 連番分解を選択。
3. 処理完了後にプレビュー・保存。

## ダウンロードと制限事項

初回のみ FFmpeg WASM（約 30 MB）をダウンロードします。

## 処理モード

| モード | 出力 | 用途 |
| --- | --- | --- |
| 速度・逆再生・リサイズ | 最適化 GIF | 軽量化・テンポ調整 |
| PNG 連番分解 | 連番 PNG の ZIP | 素材抽出・再編集 |

## よくある質問

### 初回だけ時間がかかる理由は？

FFmpeg WASM（約30MB）をダウンロードしキャッシュするためです。

### 幅 0 の意味は？

元の幅を維持します。

### GIF は送信されますか？

いいえ、ローカル Web Worker で実行します。

## 関連ツール

- [動画から GIF](https://xingzuoshe.cn/ja/video/video-to-gif.md): 短い動画から FFmpeg の 2 段階パレットで鮮明な GIF アニメをローカル生成します。
- [画像一括圧縮・リサイズ](https://xingzuoshe.cn/ja/images/image-compressor.md): JPG・PNG・WebP・HEIC 画像を品質・最大辺・目標 KB でローカル圧縮し、ZIP でまとめて保存できます。
- [動画圧縮・カット](https://xingzuoshe.cn/ja/video/video-compressor.md): 短尺動画をブラウザ内でトリミングし、解像度・CRF 画質で H.264 MP4 へ圧縮します。
