---
title: "Invisible Character Inspector"
description: "Zero-dependency detector and cleaner for zero-width spaces, BOM, NBSP and bidi control characters with smart-quote normalization."
url: "https://xingzuoshe.cn/en/development/invisible-chars/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Invisible Character Inspector

> Zero-dependency detector and cleaner for zero-width spaces, BOM, NBSP and bidi control characters with smart-quote normalization.

- **Interactive tool**: https://xingzuoshe.cn/en/development/invisible-chars/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Paste text to inspect or click Load sample.
2. Review highlighted Unicode codepoint badges and counts.
3. Clean invisible characters or copy the normalized text.

## Downloads and limitations

Zero external dependencies. Everything runs in browser memory.

## Common Hidden Characters

| Codepoint | Name | Issue |
| --- | --- | --- |
| U+200B / U+FEFF | ZWSP / BOM | Breaks string equality & parsers |
| U+00A0 / U+202E | NBSP / RLO | Layout glitches & spoofing |

## Frequently asked questions

### Why did copied code fail?

Often caused by ZWSP (U+200B), BOM or curly quotes.

### Safe for CJK and emoji?

Yes, only targeted control chars are removed.

### Offline?

Yes, zero dependencies.

## Related tools

- [Text Diff Checker](https://xingzuoshe.cn/en/development/text-diff.md): Compare two blocks of text or code locally with side-by-side or unified views, inline highlights and patch export.
- [Regex Tester](https://xingzuoshe.cn/en/development/regex-tester.md): Test regular expressions locally with live match highlighting, capture group table, replacement preview and common presets.
- [Text Batch Utilities](https://xingzuoshe.cn/en/office/text-utilities.md): Zero-dependency local line deduplication, sorting, reversing, blank-line cleanup, prefix/suffix wrapping and camel/snake/kebab case conversion.
