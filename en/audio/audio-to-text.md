---
title: "Audio to Text"
description: "Transcribe English or Chinese recordings, review timestamped segments and export text or subtitles."
url: "https://xingzuoshe.cn/en/audio/audio-to-text/"
lang: "en"
category: "Audio tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Audio to Text

> Transcribe English or Chinese recordings, review timestamped segments and export text or subtitles.

- **Interactive tool**: https://xingzuoshe.cn/en/audio/audio-to-text/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Choose or drop a recording up to 100 MB and 30 minutes long.
2. Select the recording language and Whisper model, then start transcription.
3. Select a timestamp to listen, edit the transcript and export TXT or SRT.

## Downloads and limitations

Whisper base is about 80 MB and Whisper small is about 252 MB. Noise, dialects and silence can cause errors. The tool does not identify individual speakers.

## Whisper models and export formats

| Option | Size / format details | Best for |
| --- | --- | --- |
| Standard · Whisper base | Model ~80 MB; faster download and transcription | Clear single-speaker notes, podcasts, and clean recordings |
| Higher accuracy · Whisper small | Model ~252 MB; better accuracy for accents and mixed speech | Fast speech, technical vocabulary, or mild background noise |
| Plain text (TXT) | Clean paragraph transcript after your edits | Meeting notes, articles, and interview summaries |
| Subtitles (SRT) | Timestamped SubRip subtitle blocks | Importing directly into Premiere, DaVinci Resolve, CapCut, or YouTube |

## Frequently asked questions

### Why do MP3 or M4A files download an extra decoder compared to WAV?

16 kHz mono PCM WAV files are read directly by the ~23 MB speech runtime. Other formats like MP3, M4A, or OGG load an additional ~32 MB decoder on demand, which your browser caches afterward.

### Does Audio to Text label different speakers?

No. Speaker diarization is not supported, and overlapping voices or heavy noise can cause mistakes. Click any timestamp to replay that segment and edit the text inline.

### What are the file size and duration limits?

Each recording can be up to 100 MB and 30 minutes long in WAV, MP3, M4A, or OGG format. Split longer meetings into shorter clips before transcribing.

## Related tools

- [Video to Audio](https://xingzuoshe.cn/en/video/video-to-audio.md): Extract MP3, M4A or WAV audio tracks from video files locally, including 16 kHz mono WAV ready for transcription.
- [Chinese Text to Speech](https://xingzuoshe.cn/en/audio/chinese-text-to-speech.md): Generate Mandarin speech from Chinese text, listen to the result and download a WAV file.
- [Subtitle Converter & Shifter](https://xingzuoshe.cn/en/video/subtitle-converter.md): Convert SRT, WebVTT and plain TXT locally, shift timestamps to fix sync and merge bilingual subtitle tracks.
