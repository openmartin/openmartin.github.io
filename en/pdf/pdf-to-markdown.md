---
title: "PDF to Markdown"
description: "Recognize text and tables in a PDF, compare each page with the Markdown and export detected pictures."
url: "https://xingzuoshe.cn/en/pdf/pdf-to-markdown/"
lang: "en"
category: "PDF tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF to Markdown

> Recognize text and tables in a PDF, compare each page with the Markdown and export detected pictures.

- **Interactive tool**: https://xingzuoshe.cn/en/pdf/pdf-to-markdown/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Choose a PDF up to 100 MB and 50 pages and preview the original.
2. Start conversion. Browse pages as they finish or switch between the PDF and Markdown on mobile.
3. Review the output, copy one page or the full document, or download Markdown with its images as a ZIP.

## Downloads and limitations

Equations are skipped. Markdown tables cannot preserve merged cells. Check columns, complex layouts and low-resolution scans. Decrypt protected PDFs before use.

## Export options and model components

| Option / Component | Output or download size | Best for |
| --- | --- | --- |
| Copy page / Copy all text | Plain Markdown copied directly to your clipboard | Quickly pasting into notes, editors, or AI prompts |
| Download Markdown (.md) | Single Markdown document with headings, paragraphs, and tables | Saving to Obsidian, Notion, Git repositories, or knowledge bases |
| Download Markdown + images (ZIP) | Markdown with relative-path PNG pictures (Markdown only if no images) | Complete offline archiving of illustrated PDFs |
| Layout & OCR models | Docling Heron INT8 (~68.5 MB) + PP-OCRv6 (~31.2 MB) | General pages; TableFormer (~381.5 MB) downloads only when tables are detected |

## Frequently asked questions

### Does this work on scanned image-only PDFs?

Yes. Each page runs through layout detection and OCR so both digital and scanned PDFs can be converted to Markdown. Review low-resolution scans and multi-column pages side by side against the original preview.

### Why are math equations omitted or merged table cells flattened?

Equations are skipped during conversion, and standard Markdown tables cannot represent row-span or column-span merges. For complex tables, crop a single table image and use Image to Table to export Excel with merged cells preserved.

### Why do images look broken after extracting the ZIP?

The Markdown file links to extracted PNGs using relative paths inside the ZIP archive. Extract the full archive while preserving its folder structure rather than moving only the .md file.

### Can I convert a password-protected PDF?

No. Decrypt or remove the password from the PDF using your system PDF viewer before loading it here.

## Related tools

- [PDF Text Extractor](https://xingzuoshe.cn/en/pdf/pdf-extract-text.md): Extract selectable text from digital PDFs instantly with zero AI models, count words/characters and download TXT.
- [PDF to Images](https://xingzuoshe.cn/en/pdf/pdf-to-images.md): Render PDF pages to PNG, JPG or WebP images in your browser, pick page ranges and download individually or as a ZIP.
- [Image to Table](https://xingzuoshe.cn/en/images/image-to-table.md): Extract an editable table from an image and export it as Excel, Markdown, CSV or structure JSON.
