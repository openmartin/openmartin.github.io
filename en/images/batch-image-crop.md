---
title: "Batch Image Crop"
description: "Crop up to 50 JPG, PNG, WebP, AVIF or HEIC photos at once locally with a resizable 8-handle freeform/ratio crop box (synced by % or exact px), 4-edge margin trimming, aspect ratio + 9-point anchor, uniform output sizing, and ZIP export."
url: "https://xingzuoshe.cn/en/images/batch-image-crop/"
lang: "en"
category: "Image tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Batch Image Crop

> Crop up to 50 JPG, PNG, WebP, AVIF or HEIC photos at once locally with a resizable 8-handle freeform/ratio crop box (synced by % or exact px), 4-edge margin trimming, aspect ratio + 9-point anchor, uniform output sizing, and ZIP export.

- **Interactive tool**: https://xingzuoshe.cn/en/images/batch-image-crop/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Drop, select, or paste (Ctrl+V) up to 50 images (50 MB max each), or click Load sample images to test right away.
2. Choose Sync crop box (drag 8 handles in freeform or locked ratio and apply to all by % or px), Edge trim (cut top/bottom/left/right margins), or Ratio + anchor; step through photos to fine-tune or rotate individually.
3. Optionally set a uniform output width or exact dimensions (with Do not upscale protection) and format/quality, then click Crop all images to download individually or as a ZIP.

## Downloads and limitations

Supports up to 50 images (50 MB each) with an 8,192 px maximum output edge. Runs locally on browser Canvas with no uploads; HEIC decoding and ZIP packaging load on demand, and animated GIFs export the first frame only.

## Common Batch Crop Aspect Ratios & Recommended Output Sizes

| Aspect Ratio | Recommended Output Size | Best Use Cases |
| --- | --- | --- |
| 1:1 Square | 800×800 / 1080×1080 px | E-commerce product grids, avatars, square social posts |
| 4:5 / 3:4 Portrait | 1080×1350 / 1080×1440 px | Instagram portrait feeds, lookbooks, vertical product cards |
| 16:9 Widescreen | 1280×720 / 1920×1080 px | YouTube thumbnails, slide decks, blog hero banners |
| 9:16 Vertical | 1080×1920 px | Reels, Shorts, TikTok covers, mobile wallpapers |
| 4:3 / 3:2 Photo | Native cropped size or 1200 px width | DSLR photo sets, portfolios, documentation, photo prints |

## Frequently asked questions

### Will mixing landscape, portrait, and different-resolution photos stretch or distort them?

No. Each photo is cropped to the largest in-bounds rectangle matching your target aspect ratio without stretching. If you enable uniform output sizing, images are resampled cleanly after cropping.

### How does the 9-point anchor work, and can I fix a single off-center photo?

The 9-point anchor sets the default framing alignment for the entire batch — for example, picking Top-Center keeps heads from being cut off in portrait photos. For any outlier image, click its thumbnail in the queue and drag the crop frame directly on the live stage to fine-tune its position.

### What does the Do not upscale option do?

When exporting at a uniform width or exact size (such as 1080 px), enabling Do not upscale keeps smaller cropped images at their native resolution instead of enlarging them and introducing blur.

### Are my photos uploaded to a server, and are iPhone HEIC files supported?

All cropping runs locally inside your browser using HTML5 Canvas with zero uploads. JPG, PNG, WebP, AVIF, GIF (first frame), and HEIC/HEIF are supported; HEIC decoding and ZIP creation load lightweight client libraries on demand.

## Related tools

- [Image Cropper](https://xingzuoshe.cn/en/images/image-crop-merge.md): Crop images locally by freeform, standard aspect ratios or ID photo dimensions with rotation and flip.
- [Batch Image Compressor](https://xingzuoshe.cn/en/images/image-compressor.md): Compress and resize multiple JPG, PNG, WebP or HEIC images locally by quality, max edge or target KB with ZIP export.
- [Image Format Converter](https://xingzuoshe.cn/en/images/image-format-converter.md): Convert photos and graphics to JPG, PNG or WebP, adjust quality and preview the result.
