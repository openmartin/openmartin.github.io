---
title: "音声ファイル結合"
description: "FFmpeg WASM で複数の MP3・M4A・WAV・OGG・FLAC を順番に結合し、音量調整してローカル出力。"
url: "https://xingzuoshe.cn/ja/audio/audio-merge/"
lang: "ja"
category: "音声"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 音声ファイル結合

> FFmpeg WASM で複数の MP3・M4A・WAV・OGG・FLAC を順番に結合し、音量調整してローカル出力。

- **オンラインツール**: https://xingzuoshe.cn/ja/audio/audio-merge/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 2〜20 個の音声ファイルを追加し順序を調整。
2. 出力形式・ビットレート・音量倍率を設定。
3. 結合して試聴・ダウンロード。

## ダウンロードと制限事項

キャッシュ済み FFmpeg WASM（約 32 MB）を再利用します。

## 出力形式比較

| 形式 | 音質 | 容量 |
| --- | --- | --- |
| MP3 | 汎用非可逆 | 小さめ |
| WAV | 可逆 PCM | 大きめ |

## よくある質問

### 異なるサンプルレートでも結合可能？

はい。44.1 kHz ステレオに統一して結合します。

### 最大ファイル数は？

1 回につき最大 20 ファイルです。

### 送信されますか？

いいえ、ローカル Web Worker で処理します。

## 関連ツール

- [音声変換・トリミング](https://xingzuoshe.cn/ja/audio/audio-converter.md): 波形表示・区間カット・音量調整つきで MP3/M4A/WAV/OGG/FLAC をローカル変換できます。
- [ローカルボイスレコーダー](https://xingzuoshe.cn/ja/audio/voice-recorder.md): マイク録音・一時停止・無劣化 WAV / WebM 書き出しをブラウザ完結で実行できます。
- [動画から音声を抽出](https://xingzuoshe.cn/ja/video/video-to-audio.md): MP4・MOV・MKV・WebM・HEVC動画からMP3・M4A・WAV音声をローカル抽出し、文字起こし用の16 kHzモノラルWAVにも対応。
