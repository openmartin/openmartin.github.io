---
title: "Image to Text"
description: "Extract Chinese or English text and numbers from an image, review the result and export TXT or JSON."
url: "https://xingzuoshe.cn/en/images/image-to-text/"
lang: "en"
category: "Image tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Image to Text

> Extract Chinese or English text and numbers from an image, review the result and export TXT or JSON.

- **Interactive tool**: https://xingzuoshe.cn/en/images/image-to-text/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Drop an image and check its orientation in the preview.
2. Select Recognize text and wait for the model to finish.
3. Edit the text and download TXT, or export the original recognition JSON with region coordinates.

## Downloads and limitations

Complex layouts, handwriting and blurry images can cause errors. Document formatting is not preserved.

## Export formats compared

| Format | What is included | Best for |
| --- | --- | --- |
| Plain text (TXT) | Your reviewed and edited extracted text | Copying text from screenshots, receipts, slides, or notes |
| Recognition JSON | Raw text blocks with bounding coordinates and confidence scores | Developer inspection, coordinate mapping, and post-processing |

## Frequently asked questions

### Which languages work best, and is handwriting supported?

PP-OCRv6 small is optimized for printed Chinese, English, and digits. Cursive handwriting, stylized fonts, and blurry photos can produce errors.

### What happens if I upload a very high-resolution photo?

Images larger than 40 megapixels are scaled down proportionally in your browser before OCR so recognition remains stable without leaving your device.

### Does the extracted text keep multi-column document formatting?

No. Image to Text focuses on clean text extraction. For structured pages with tables and figures, try PDF to Markdown or Image to Table.

## Related tools

- [PDF to Markdown](https://xingzuoshe.cn/en/pdf/pdf-to-markdown.md): Recognize text and tables in a PDF, compare each page with the Markdown and export detected pictures.
- [Image to Table](https://xingzuoshe.cn/en/images/image-to-table.md): Extract an editable table from an image and export it as Excel, Markdown, CSV or structure JSON.
- [Text Batch Utilities](https://xingzuoshe.cn/en/office/text-utilities.md): Zero-dependency local line deduplication, sorting, reversing, blank-line cleanup, prefix/suffix wrapping and camel/snake/kebab case conversion.
