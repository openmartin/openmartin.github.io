---
title: "PDF Annotator, Form Filler & Redactor"
description: "Add text, highlights, freehand drawings, checkmarks, and blackout/whiteout redactions to PDFs locally with optional rasterized permanent redaction and zero uploads."
url: "https://xingzuoshe.cn/en/pdf/pdf-editor/"
lang: "en"
category: "PDF tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF Annotator, Form Filler & Redactor

> Add text, highlights, freehand drawings, checkmarks, and blackout/whiteout redactions to PDFs locally with optional rasterized permanent redaction and zero uploads.

- **Interactive tool**: https://xingzuoshe.cn/en/pdf/pdf-editor/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Drop or select a PDF up to 100 MB and use the page controls to navigate to the page you want to edit.
2. Choose Text, Highlight, Blackout, Whiteout, Freehand Pen, Checkmark (✓), or Cross (✕) and click or drag on the page canvas; undo or clear per page anytime.
3. Enable Flatten redacted pages to images if you need underlying text permanently removed, then click Export edited PDF.

## Downloads and limitations

Loads pdfjs-dist and pdf-lib on demand from jsDelivr; PDFs never leave your device. Standard export overlays transparent PNG annotations to keep original text selectable; flattening rasterizes redacted pages for irreversible privacy. Decrypt password-protected PDFs first.

## Standard overlay vs. permanent raster redaction

| Export option | How pages are written | Recommended for |
| --- | --- | --- |
| Standard export (default) | Overlays high-DPI transparent PNG annotations; keeps original vector text selectable | Filling forms, adding notes, highlighting, and review checkmarks |
| Flatten redacted pages | Bakes blackout marks and page pixels into a new image layer, destroying underlying text | Permanently hiding SSNs, phone numbers, bank accounts, or prices |
| Per-page undo & clear | Tracks annotations independently per page for quick adjustments | Iterating cleanly on text placement before saving |

## Frequently asked questions

### Why is drawing a black box alone not enough for real PDF redaction?

A plain black overlay leaves the original PDF text underneath, so anyone can still highlight, copy, or search the hidden words. Enabling Flatten redacted pages rasterizes any page with blackout boxes so the underlying text is permanently removed.

### Are my PDF files uploaded anywhere?

Never. Both pdfjs-dist rendering and pdf-lib export run strictly inside your browser memory; only the open-source libraries load on demand from jsDelivr.

### Can I reflow or edit existing PDF paragraphs?

This tool focuses on fast form filling, annotations, and redaction: you can cover old text with Whiteout and type new text on top, rather than reflowing original PDF paragraphs. Decrypt password-protected PDFs first.

## Related tools

- [Sign & Stamp PDF](https://xingzuoshe.cn/en/pdf/pdf-sign.md): Draw a signature, upload a stamp or generate a text seal and place it on any PDF page locally with zero uploads.
- [PDF Watermark & Page Numbers](https://xingzuoshe.cn/en/pdf/pdf-watermark.md): Add tiled diagonal text watermarks and automatic page numbers to PDFs locally with live preview.
- [PDF Page Organizer](https://xingzuoshe.cn/en/pdf/pdf-organizer.md): Rotate, reorder, duplicate or remove PDF pages visually in your browser and export a clean new PDF.
