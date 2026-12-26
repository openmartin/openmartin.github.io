---
title: "Image to Table"
description: "Extract an editable table from an image and export it as Excel, Markdown, CSV or structure JSON."
url: "https://xingzuoshe.cn/en/images/image-to-table/"
lang: "en"
category: "Image tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Image to Table

> Extract an editable table from an image and export it as Excel, Markdown, CSV or structure JSON.

- **Interactive tool**: https://xingzuoshe.cn/en/images/image-to-table/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Crop the image to one complete, upright table and upload it.
2. Choose Fast or Accurate mode, review the download estimate and start recognition.
3. Check merged cells against the image, edit the text and export your table.

## Downloads and limitations

Models and dictionaries total about 39.0 MB in Fast mode or 412.7 MB in Accurate mode, plus runtime components. Excel preserves merged cells. Markdown and CSV place their text in the top-left cell. Review complex layouts and handwriting.

## Recognition modes and export formats

| Mode / Format | Size or structure behavior | Recommended use |
| --- | --- | --- |
| Fast mode (SLANet+) | Models & dictionaries ~39.0 MB; faster download and run | Clean screenshots and simple bordered tables |
| Accurate mode (TableFormer) | Models & dictionaries ~412.7 MB; higher structural accuracy | Multi-level headers, merged cells, and borderless tables |
| Excel (.xlsx) | Preserves merged cells (loads ~0.94 MB exporter on first download) | Financial sheets, invoices, and spreadsheet calculations |
| Markdown / CSV / JSON | Merged text placed in top-left cell for MD/CSV; JSON keeps merge metadata | Documentation, scripts, and data pipelines |

## Frequently asked questions

### How can I get the most accurate table extraction?

Crop the image tightly around a single upright table with legible text. For nested headers, merged cells, or borderless layouts, choose Accurate mode.

### How do Excel, Markdown, and CSV handle merged cells differently?

Excel (.xlsx) preserves every merged row and column range. Because Markdown and CSV do not support merged cells, merged text is written into the top-left cell of each range, and Markdown uses the first row as headers.

### Can I fix OCR typos or merged cells before downloading?

Yes. Double-click any cell or edit it in the formula-style bar, and merge, unmerge, undo, or redo selections. Every export format uses your edited table.

## Related tools

- [Excel & CSV Viewer / Converter](https://xingzuoshe.cn/en/office/spreadsheet-tool.md): Open .xlsx, .csv and .tsv files locally, switch worksheets, filter rows and export to CSV, JSON or Excel.
- [Image to Text](https://xingzuoshe.cn/en/images/image-to-text.md): Extract Chinese or English text and numbers from an image, review the result and export TXT or JSON.
- [PDF to Markdown](https://xingzuoshe.cn/en/pdf/pdf-to-markdown.md): Recognize text and tables in a PDF, compare each page with the Markdown and export detected pictures.
