---
title: "Video Compressor & Trimmer"
description: "Trim short videos and compress them to H.264 MP4 locally by max width, CRF quality preset and optional mute."
url: "https://xingzuoshe.cn/en/video/video-compressor/"
lang: "en"
category: "Video tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Video Compressor & Trimmer

> Trim short videos and compress them to H.264 MP4 locally by max width, CRF quality preset and optional mute.

- **Interactive tool**: https://xingzuoshe.cn/en/video/video-compressor/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Select a video file up to 200 MB.
2. Pick max width, quality preset, optional trim times and mute option.
3. Click Compress, check size savings and download the MP4.

## Downloads and limitations

Single-threaded browser transcoding is best for short clips. First run downloads about 32 MB of FFmpeg software (shared cache).

## Quality presets

| Preset | CRF | Trade-off |
| --- | --- | --- |
| High | 23 | Near-original detail |
| Balanced | 28 | Strong size savings |
| Smallest | 32 | Best for messaging apps |

## Frequently asked questions

### How do I compress a video under 20 MB for WhatsApp or Discord?

Lower the max width (e.g., 720p or 480p), choose a higher CRF compression level, trim unused footage, or mute audio if not needed, then export H.264 MP4.

### Why is browser video compression slower than desktop software?

Single-threaded WebAssembly FFmpeg runs inside browser memory for privacy without uploading files, so it works best on short clips.

### What output format does the video compressor produce?

All compressed videos export as widely compatible H.264 MP4 files that play smoothly on phones, browsers, and messaging apps.

## Related tools

- [HEVC to MP4](https://xingzuoshe.cn/en/video/hevc-to-mp4.md): Convert H.265 video into a more widely playable H.264 MP4 in your browser.
- [Video Rotate, Flip & Speed](https://xingzuoshe.cn/en/video/video-transform.md): Rotate sideways videos (90°/180°/270°), mirror/flip horizontally or vertically and adjust speed (0.5×–2×) locally.
- [Video to GIF](https://xingzuoshe.cn/en/video/video-to-gif.md): Turn short video clips into sharp, compact animated GIFs locally using two-stage FFmpeg palette optimization.
