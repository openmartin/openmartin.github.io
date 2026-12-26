---
title: "Audio Merger & Joiner"
description: "Concatenate multiple MP3, M4A, WAV, OGG or FLAC tracks sequentially in your browser with FFmpeg WASM and volume gain."
url: "https://xingzuoshe.cn/en/audio/audio-merge/"
lang: "en"
category: "Audio tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Audio Merger & Joiner

> Concatenate multiple MP3, M4A, WAV, OGG or FLAC tracks sequentially in your browser with FFmpeg WASM and volume gain.

- **Interactive tool**: https://xingzuoshe.cn/en/audio/audio-merge/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Add 2 to 20 audio files and reorder them with arrows.
2. Select output format (MP3/M4A/WAV), bitrate and volume multiplier.
3. Click Merge audio, preview playback and download.

## Downloads and limitations

Reuses the cached ~32 MB FFmpeg WASM engine. Large lossless files take longer to process.

## Output Formats

| Format | Quality | Size |
| --- | --- | --- |
| MP3 | Widely compatible lossy | Smaller |
| WAV | Lossless PCM | Larger |

## Frequently asked questions

### Can I merge files with different sample rates?

Yes. FFmpeg normalizes every track to 44.1 kHz stereo before joining.

### How many files per merge?

Up to 20 audio files per run.

### Are tracks uploaded?

No, all processing stays in a local Web Worker.

## Related tools

- [Audio Converter & Trimmer](https://xingzuoshe.cn/en/audio/audio-converter.md): Convert MP3, M4A, WAV, OGG or FLAC locally with waveform preview, start/end trimming and volume gain.
- [Local Voice Recorder](https://xingzuoshe.cn/en/audio/voice-recorder.md): Record microphone audio right in your browser with pause/resume and export lossless WAV or WebM without uploading.
- [Video to Audio](https://xingzuoshe.cn/en/video/video-to-audio.md): Extract MP3, M4A or WAV audio tracks from video files locally, including 16 kHz mono WAV ready for transcription.
