---
title: "GIF Editor & Frame Extractor"
description: "Speed up, slow down, reverse, resize GIF animations or extract PNG frame sequences as a ZIP locally with FFmpeg WASM."
url: "https://xingzuoshe.cn/en/images/gif-editor/"
lang: "en"
category: "Image tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# GIF Editor & Frame Extractor

> Speed up, slow down, reverse, resize GIF animations or extract PNG frame sequences as a ZIP locally with FFmpeg WASM.

- **Interactive tool**: https://xingzuoshe.cn/en/images/gif-editor/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Select a local .gif file.
2. Choose speed/reverse/resize mode or Extract PNG frames ZIP.
3. Click Start processing to preview and download the output.

## Downloads and limitations

First run downloads FFmpeg WASM (~30 MB cached). Long or large GIFs take more time and memory.

## Processing Modes

| Mode | Output | Use case |
| --- | --- | --- |
| Speed / reverse / resize | Optimized GIF animation | Memes & file trimming |
| Extract PNG frames | ZIP of numbered PNGs | Frame editing & assets |

## Frequently asked questions

### Why is the first run slower?

It downloads and caches ~30 MB of FFmpeg WASM in your browser.

### What does width 0 mean?

Keeps the original width (rounded to even pixels for compatibility).

### Is my GIF uploaded?

No, processing runs in a local Web Worker.

## Related tools

- [Video to GIF](https://xingzuoshe.cn/en/video/video-to-gif.md): Turn short video clips into sharp, compact animated GIFs locally using two-stage FFmpeg palette optimization.
- [Batch Image Compressor](https://xingzuoshe.cn/en/images/image-compressor.md): Compress and resize multiple JPG, PNG, WebP or HEIC images locally by quality, max edge or target KB with ZIP export.
- [Video Compressor & Trimmer](https://xingzuoshe.cn/en/video/video-compressor.md): Trim short videos and compress them to H.264 MP4 locally by max width, CRF quality preset and optional mute.
