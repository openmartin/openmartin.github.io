---
title: "音声変換・トリミング"
description: "波形表示・区間カット・音量調整つきで MP3/M4A/WAV/OGG/FLAC をローカル変換できます。"
url: "https://xingzuoshe.cn/ja/audio/audio-converter/"
lang: "ja"
category: "音声"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 音声変換・トリミング

> 波形表示・区間カット・音量調整つきで MP3/M4A/WAV/OGG/FLAC をローカル変換できます。

- **オンラインツール**: https://xingzuoshe.cn/ja/audio/audio-converter/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 100 MB 以下の音声ファイルを追加します。
2. 出力形式・区間・音量を設定します。
3. 変換後に試聴して保存します。

## ダウンロードと制限事項

初回のみ約 32 MB の FFmpeg を読み込みます（共有）。

## 出力形式の比較

| 形式 | 仕様 | 用途 |
| --- | --- | --- |
| MP3 | 192 kbps 非可逆 | 汎用再生 |
| M4A | AAC 192 kbps | 高音質・軽量 |
| WAV 16k | 16 kHz モノラル PCM | 文字起こしに最適 |

## よくある質問

### WAV が MP3 より大きい理由は？

WAV は非圧縮 PCM のためファイルサイズが大きくなります。

### 無音部分をカットできますか？

開始・終了秒数を指定して変換してください。

### 音声は送信されますか？

いいえ。FFmpeg がブラウザ内でローカル処理します。

## 関連ツール

- [音声ファイル結合](https://xingzuoshe.cn/ja/audio/audio-merge.md): FFmpeg WASM で複数の MP3・M4A・WAV・OGG・FLAC を順番に結合し、音量調整してローカル出力。
- [動画から音声を抽出](https://xingzuoshe.cn/ja/video/video-to-audio.md): MP4・MOV・MKV・WebM・HEVC動画からMP3・M4A・WAV音声をローカル抽出し、文字起こし用の16 kHzモノラルWAVにも対応。
- [ローカルボイスレコーダー](https://xingzuoshe.cn/ja/audio/voice-recorder.md): マイク録音・一時停止・無劣化 WAV / WebM 書き出しをブラウザ完結で実行できます。
