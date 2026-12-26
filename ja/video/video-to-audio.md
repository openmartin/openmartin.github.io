---
title: "動画から音声を抽出"
description: "MP4・MOV・MKV・WebM・HEVC動画からMP3・M4A・WAV音声をローカル抽出し、文字起こし用の16 kHzモノラルWAVにも対応。"
url: "https://xingzuoshe.cn/ja/video/video-to-audio/"
lang: "ja"
category: "動画"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 動画から音声を抽出

> MP4・MOV・MKV・WebM・HEVC動画からMP3・M4A・WAV音声をローカル抽出し、文字起こし用の16 kHzモノラルWAVにも対応。

- **オンラインツール**: https://xingzuoshe.cn/ja/video/video-to-audio/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 最大200 MBの動画ファイルをドロップまたは選択します。
2. 出力形式（MP3、M4A、ステレオWAV、16 kHzモノラルWAV）を選びます。
3. 抽出を開始し、試聴後に音声ファイルをダウンロードします。

## ダウンロードと制限事項

初回は約32 MBのFFmpegを取得します（HEVC→MP4とキャッシュ共有）。最初の音声トラックのみ抽出します。

## 出力音声形式の比較

| 形式 | コーデックと仕様 | おすすめの用途 |
| --- | --- | --- |
| MP3 | libmp3lame · 192 kbps ステレオ | 汎用再生・共有・ポッドキャスト |
| M4A | AAC · 192 kbps (faststart) | Apple端末やWeb向けの軽量高音質 |
| WAV（標準） | PCM 16-bit · 44.1 kHz ステレオ無圧縮 | 動画編集や保存用アーカイブ |
| WAV（16 kHzモノラル） | PCM 16-bit · 16 kHz モノラル | 追加デコーダーなしで文字起こしにそのまま使用可能 |

## よくある質問

### HEVC→MP4変換より処理が速いのはなぜ？

-vn で映像の再エンコードを省き、最初の音声トラックのみを処理するためです。

### 動画内の会話を文字起こしするには？

16 kHzモノラルWAVを選んで抽出し、結果カードのリンクから音声の文字起こしへ読み込んでください。

### 音声トラックがない動画を選ぶとどうなりますか？

空ファイルを出力せず、音声トラックが見つからない旨を明示します。

## 関連ツール

- [音声の文字起こし](https://xingzuoshe.cn/ja/audio/audio-to-text.md): 英語または中国語の録音を文字起こしし、タイムスタンプ付きのセグメントを確認して、テキストまたは字幕をエクスポートします。
- [音声変換・トリミング](https://xingzuoshe.cn/ja/audio/audio-converter.md): 波形表示・区間カット・音量調整つきで MP3/M4A/WAV/OGG/FLAC をローカル変換できます。
- [HEVCをMP4に変換](https://xingzuoshe.cn/ja/video/hevc-to-mp4.md): ブラウザ内でH.265動画を、より幅広く再生できるH.264 MP4に変換します。
