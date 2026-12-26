---
title: "Image Background Remover"
description: "Isolate a subject with BiRefNet Lite 512 and save a transparent PNG at the original dimensions."
url: "https://xingzuoshe.cn/en/images/background-remover/"
lang: "en"
category: "Image tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Image Background Remover

> Isolate a subject with BiRefNet Lite 512 and save a transparent PNG at the original dimensions.

- **Interactive tool**: https://xingzuoshe.cn/en/images/background-remover/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Select a JPG, PNG or WebP image.
2. Select Remove background. The tool uses WebGPU and float16 where supported, otherwise it falls back to CPU.
3. Compare the subject edges with the original, then download the transparent PNG.

## Downloads and limitations

Float16 weights are about 98.5 MB and Float32 weights are about 191.9 MB. A connection to ModelScope is required on first use. The 512-resolution model can miss fine hair and translucent edges.

## Execution backends compared

| Backend | Model download | Device support & speed |
| --- | --- | --- |
| WebGPU + Float16 (automatic) | About 98.5 MB | Modern browsers with WebGPU and float16; faster inference and smaller download |
| CPU + Float32 (fallback) | About 191.9 MB | Broad browser compatibility when WebGPU is unavailable; slower on large batches |

## Frequently asked questions

### Does background removal shrink my image dimensions?

No. While BiRefNet Lite predicts the mask at 512 resolution, the downloaded transparent PNG keeps the exact width and height of your original image.

### Why can fine hair or glass edges need touch-up?

A 512-resolution mask excels at clear product photos and portraits, but wispy hair, translucent glass, or low-contrast edges can retain minor artifacts.

### Are my photos uploaded to a server?

No. Only the model weights download from ModelScope on first use; image processing and PNG export run locally in your browser (JPG, PNG, or WebP up to 50 MB).

## Related tools

- [Image Cropper](https://xingzuoshe.cn/en/images/image-crop-merge.md): Crop images locally by freeform, standard aspect ratios or ID photo dimensions with rotation and flip.
- [Image Filters & Adjustments](https://xingzuoshe.cn/en/images/image-filters.md): Zero-dependency live editor for brightness, contrast, saturation, hue, sepia, grayscale, invert, blur and corner radius.
- [Batch Image Compressor](https://xingzuoshe.cn/en/images/image-compressor.md): Compress and resize multiple JPG, PNG, WebP or HEIC images locally by quality, max edge or target KB with ZIP export.
