---
title: "Video to Audio"
description: "Extract MP3, M4A or WAV audio tracks from video files locally, including 16 kHz mono WAV ready for transcription."
url: "https://xingzuoshe.cn/en/video/video-to-audio/"
lang: "en"
category: "Video tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Video to Audio

> Extract MP3, M4A or WAV audio tracks from video files locally, including 16 kHz mono WAV ready for transcription.

- **Interactive tool**: https://xingzuoshe.cn/en/video/video-to-audio/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Drop or choose an MP4, MOV, MKV, WebM or HEVC video up to 200 MB.
2. Select your output format (MP3, M4A, stereo WAV or 16 kHz mono WAV).
3. Select Extract audio, preview the result and download it, or open Audio to Text next.

## Downloads and limitations

The first run downloads about 32 MB of FFmpeg software (shared with HEVC to MP4). Only the first audio track is extracted; videos without an audio stream cannot be exported.

## Output audio formats compared

| Format | Codec & specs | Best for |
| --- | --- | --- |
| MP3 | libmp3lame · 192 kbps stereo | Universal playback, sharing and podcasts |
| M4A | AAC · 192 kbps (faststart) | Compact crisp audio compatible with Apple devices and web |
| WAV (standard) | PCM 16-bit · 44.1 kHz stereo lossless | Video editing timelines and archival |
| WAV (16 kHz mono) | PCM 16-bit · 16 kHz mono | Direct input to Audio to Text without downloading an extra decoder |

## Frequently asked questions

### Why is extracting audio much faster than HEVC to MP4?

Audio extraction uses -vn to skip video re-encoding entirely, processing only the first audio track.

### How do I transcribe speech from a video file?

Choose WAV · 16 kHz mono, download the extracted audio, then open Audio to Text via the result link—this skips downloading the extra 32 MB audio decoder.

### What happens if a video has no audio track?

The tool inspects FFmpeg output and reports that no audio track is available instead of producing an empty file.

## Related tools

- [Audio to Text](https://xingzuoshe.cn/en/audio/audio-to-text.md): Transcribe English or Chinese recordings, review timestamped segments and export text or subtitles.
- [Audio Converter & Trimmer](https://xingzuoshe.cn/en/audio/audio-converter.md): Convert MP3, M4A, WAV, OGG or FLAC locally with waveform preview, start/end trimming and volume gain.
- [HEVC to MP4](https://xingzuoshe.cn/en/video/hevc-to-mp4.md): Convert H.265 video into a more widely playable H.264 MP4 in your browser.
