---
title: "EXIF Metadata Extractor"
description: "Extract full photo EXIF, camera & lens exposure settings, GPS coordinates (Decimal & DMS) and IPTC/XMP/ICC tags locally with search and JSON/CSV export."
url: "https://xingzuoshe.cn/en/images/exif-viewer/"
lang: "en"
category: "Image tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# EXIF Metadata Extractor

> Extract full photo EXIF, camera & lens exposure settings, GPS coordinates (Decimal & DMS) and IPTC/XMP/ICC tags locally with search and JSON/CSV export.

- **Interactive tool**: https://xingzuoshe.cn/en/images/exif-viewer/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Drop, choose or paste (Ctrl+V) up to 30 photos, or click Load sample photo to test immediately.
2. Review camera/lens exposure highlights, GPS coordinates with map links, and filter or search the full metadata table.
3. Copy any single tag, copy a photography summary, or export JSON / CSV (including batch CSV for multiple photos).

## Downloads and limitations

Supports JPG, HEIC/HEIF, TIFF, PNG, WebP and AVIF up to 50 MB each. Loads exifr from jsDelivr on demand; photos never leave your browser.

## Metadata support by image format

| Format | Extractable blocks | Notes |
| --- | --- | --- |
| JPEG / JPG | EXIF, GPS, IPTC, XMP, ICC, thumbnail | Richest camera & smartphone metadata |
| HEIC / HEIF | EXIF, GPS, XMP, ICC | Native iPhone camera format parsed directly in-browser |
| TIFF / PNG / WebP / AVIF | EXIF, IHDR, XMP, ICC | Screenshots and social-media downloads often strip EXIF |

## Frequently asked questions

### Why does a photo show no camera or GPS tags?

Messaging apps, social platforms and screenshot tools typically strip EXIF and GPS metadata. Use the original camera or phone photo file to inspect full metadata.

### Are my photos or GPS coordinates uploaded anywhere?

No. Parsing runs entirely in browser memory with exifr; images and extracted coordinates never leave your device.

### How is this different from the EXIF Cleaner tool?

EXIF Metadata Extractor focuses on full tag inspection, search, DMS/decimal GPS view and JSON/CSV export, while EXIF Cleaner losslessly strips private metadata before sharing.

## Related tools

- [EXIF Metadata Viewer & Cleaner](https://xingzuoshe.cn/en/images/image-exif-cleaner.md): Inspect camera, timestamp and GPS location metadata in photos and strip EXIF privacy data locally without losing JPEG quality.
- [Image Format Converter](https://xingzuoshe.cn/en/images/image-format-converter.md): Convert photos and graphics to JPG, PNG or WebP, adjust quality and preview the result.
- [Batch Image Compressor](https://xingzuoshe.cn/en/images/image-compressor.md): Compress and resize multiple JPG, PNG, WebP or HEIC images locally by quality, max edge or target KB with ZIP export.
