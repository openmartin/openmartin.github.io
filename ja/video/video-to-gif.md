---
title: "動画から GIF"
description: "短い動画から FFmpeg の 2 段階パレットで鮮明な GIF アニメをローカル生成します。"
url: "https://xingzuoshe.cn/ja/video/video-to-gif/"
lang: "ja"
category: "動画"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 動画から GIF

> 短い動画から FFmpeg の 2 段階パレットで鮮明な GIF アニメをローカル生成します。

- **オンラインツール**: https://xingzuoshe.cn/ja/video/video-to-gif/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 200 MB 以下の動画を選びます。
2. 開始・長さ・FPS・幅を設定します。
3. GIF を生成してダウンロードします。

## ダウンロードと制限事項

初回約 32 MB 共有キャッシュ。3〜15 秒がおすすめです。

## おすすめ GIF 設定

| 項目 | 目安 | 影響 |
| --- | --- | --- |
| 長さ | 3〜15 秒 | ファイルサイズ |
| FPS | 10〜15 fps | 滑らかさと容量 |
| 幅 | 480〜640 px | 資料・チャット向け |

## よくある質問

### MP4 動画を高画質な GIF に変換するコツは？

開始秒数と長さ（3〜15 秒推奨）、FPS、横幅を設定して変換してください。FFmpeg の 2 パスパレット最適化により、色のにじみを抑えて軽量な GIF を作成します。

### 切り取り開始位置を正確に決めるには？

プレーヤーで目的の場面までシークし、現在再生位置の取り込みボタンを使うと秒数を正確に設定できます。

### 動画ファイルはサーバーへアップロードされますか？

いいえ。初回に約 32 MB の FFmpeg WASM を読み込むだけで、変換処理はすべてローカル完結です。

## 関連ツール

- [GIF 編集＆フレーム分解](https://xingzuoshe.cn/ja/images/gif-editor.md): FFmpeg WASM で GIF の速度変更・逆再生・リサイズ、または PNG 連番 ZIP への分解をローカル実行。
- [動画フレーム抽出・一覧表](https://xingzuoshe.cn/ja/video/video-frame-capture.md): FFmpeg 不要で元解像度のサムネイル切り出しやストーリーボード生成ができます。
- [動画圧縮・カット](https://xingzuoshe.cn/ja/video/video-compressor.md): 短尺動画をブラウザ内でトリミングし、解像度・CRF 画質で H.264 MP4 へ圧縮します。
