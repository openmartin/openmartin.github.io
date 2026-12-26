---
title: "Text Diff Checker"
description: "Compare two blocks of text or code locally with side-by-side or unified views, inline highlights and patch export."
url: "https://xingzuoshe.cn/en/development/text-diff/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Text Diff Checker

> Compare two blocks of text or code locally with side-by-side or unified views, inline highlights and patch export.

- **Interactive tool**: https://xingzuoshe.cn/en/development/text-diff/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Paste the original text on the left and modified text on the right, or load the sample.
2. Select Compare and switch between split/unified views, ignore whitespace or ignore case.
3. Review added, removed and unchanged line counts, and copy the Unified Diff patch if needed.

## Downloads and limitations

Runs entirely in browser memory with zero downloads. Very long lines switch to whole-line highlighting to stay responsive.

## Views and comparison options

| Option | Behavior | Common use cases |
| --- | --- | --- |
| Split view | Side-by-side layout with inline token highlights | Reviewing configs, prose edits and code changes on desktop |
| Unified view | Single-column +/- diff layout | Checking diffs on mobile or scanning logs |
| Ignore whitespace / case | Normalizes extra spaces or letter casing before matching | Filtering indentation or formatting noise |
| Copy Unified Diff | Generates standard --- / +++ / @@ patch text | Pasting into pull requests, issues or handoff notes |

## Frequently asked questions

### Is my pasted text or source code uploaded anywhere?

No. Diffing runs instantaneously in pure native JavaScript inside your browser tab with zero network requests.

### Does it highlight word-level changes inside modified lines?

Yes. Split view pairs consecutive removed and added lines and runs a token-level Myers diff to highlight exact changed words, numbers or CJK text.

### Is it safe to paste HTML or script snippets?

Yes. Every line is rendered via safe DOM text nodes (textContent), never innerHTML or eval.

## Related tools

- [JSON Formatter](https://xingzuoshe.cn/en/development/json-formatter.md): Validate, indent or minify JSON in your browser.
- [Invisible Character Inspector](https://xingzuoshe.cn/en/development/invisible-chars.md): Zero-dependency detector and cleaner for zero-width spaces, BOM, NBSP and bidi control characters with smart-quote normalization.
- [Regex Tester](https://xingzuoshe.cn/en/development/regex-tester.md): Test regular expressions locally with live match highlighting, capture group table, replacement preview and common presets.
