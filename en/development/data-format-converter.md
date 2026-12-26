---
title: "JSON / YAML / CSV Converter"
description: "Convert between JSON, YAML and CSV locally in your browser with custom delimiters and Excel-friendly UTF-8 BOM CSV export."
url: "https://xingzuoshe.cn/en/development/data-format-converter/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# JSON / YAML / CSV Converter

> Convert between JSON, YAML and CSV locally in your browser with custom delimiters and Excel-friendly UTF-8 BOM CSV export.

- **Interactive tool**: https://xingzuoshe.cn/en/development/data-format-converter/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Select input and output formats, paste your data or load a sample.
2. Adjust CSV delimiter, JSON indentation and optional UTF-8 BOM.
3. Click Convert, then copy or download the result.

## Downloads and limitations

All processing stays in your browser. YAML parsing loads js-yaml on demand.

## Conversion notes

| Direction | Behavior | Tip |
| --- | --- | --- |
| JSON ↔ YAML | Preserves nested structures | Ideal for K8s/Docker |
| JSON → CSV | Flattens object arrays | Use UTF-8 BOM for Excel |
| CSV → JSON | RFC 4180 parser | First row sets keys |

## Frequently asked questions

### Why add UTF-8 BOM to CSV?

Helps Excel on Windows detect UTF-8 characters properly.

### Does js-yaml run safely?

Yes, js-yaml 4.1.0 uses safe loading by default.

### Are config files uploaded?

No, everything converts locally.

## Related tools

- [JSON Formatter](https://xingzuoshe.cn/en/development/json-formatter.md): Validate, indent or minify JSON in your browser.
- [XML Formatter, JSON, XPath & Entities](https://xingzuoshe.cn/en/development/xml-tools.md): Zero-dependency XML formatter/minifier, XML to JSON converter, browser-native XPath evaluator and HTML entity codec.
- [Excel & CSV Viewer / Converter](https://xingzuoshe.cn/en/office/spreadsheet-tool.md): Open .xlsx, .csv and .tsv files locally, switch worksheets, filter rows and export to CSV, JSON or Excel.
