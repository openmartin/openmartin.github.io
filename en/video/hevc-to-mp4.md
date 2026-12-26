---
title: "HEVC to MP4"
description: "Convert H.265 video into a more widely playable H.264 MP4 in your browser."
url: "https://xingzuoshe.cn/en/video/hevc-to-mp4/"
lang: "en"
category: "Video tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# HEVC to MP4

> Convert H.265 video into a more widely playable H.264 MP4 in your browser.

- **Interactive tool**: https://xingzuoshe.cn/en/video/hevc-to-mp4/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Choose an MP4, MOV, MKV or HEVC video up to 200 MB.
2. Select the output dimensions and start conversion.
3. Preview the converted video and download the MP4.

## Downloads and limitations

The first conversion downloads about 32 MB of FFmpeg software. Only the first video and audio tracks are retained. Browser transcoding is best suited to short clips.

## Output dimensions and encoding options

| Setting / Detail | Output specification | Best for |
| --- | --- | --- |
| Keep original dimensions | Original resolution · H.264 video + AAC audio MP4 | Short clips where you want full native resolution |
| Limit longest edge to 1,920 px | Scales 4K or oversized clips down to 1080p max | Faster browser transcoding and smaller files for messaging or web sharing |
| FFmpeg runtime | About 32 MB one-time download (no AI model) | Cached by the browser for future conversions without uploading video |

## Frequently asked questions

### Why do iPhone or camera HEVC videos play with audio only on Windows?

Many phones and action cameras record in HEVC (H.265) to save storage, which older players, Windows setups without the HEVC extension, and some editors cannot decode. Converting to H.264 / AAC MP4 restores universal playback.

### Why is browser video conversion slower than a desktop app?

Transcoding runs locally on your CPU via FFmpeg WebAssembly so your video never leaves your device. It works best for short clips up to 200 MB—pick the 1,920 px option to speed up 4K clips significantly.

### Are multiple audio tracks or embedded subtitles preserved?

No. To maximize playback compatibility, only the first video track and first audio track are copied into the output MP4.

## Related tools

- [Video Compressor & Trimmer](https://xingzuoshe.cn/en/video/video-compressor.md): Trim short videos and compress them to H.264 MP4 locally by max width, CRF quality preset and optional mute.
- [Video to Audio](https://xingzuoshe.cn/en/video/video-to-audio.md): Extract MP3, M4A or WAV audio tracks from video files locally, including 16 kHz mono WAV ready for transcription.
- [Video Rotate, Flip & Speed](https://xingzuoshe.cn/en/video/video-transform.md): Rotate sideways videos (90°/180°/270°), mirror/flip horizontally or vertically and adjust speed (0.5×–2×) locally.
