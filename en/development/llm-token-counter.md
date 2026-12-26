---
title: "LLM Token Counter & RAG Chunker"
description: "Zero-dependency token estimator with GPT/Claude/Gemini context window bars and interactive RAG chunking preview."
url: "https://xingzuoshe.cn/en/development/llm-token-counter/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# LLM Token Counter & RAG Chunker

> Zero-dependency token estimator with GPT/Claude/Gemini context window bars and interactive RAG chunking preview.

- **Interactive tool**: https://xingzuoshe.cn/en/development/llm-token-counter/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Paste prompts, docs or code to inspect tokens, chars, words, lines and UTF-8 bytes.
2. Compare estimated usage against popular context window sizes.
3. Tune chunk size and overlap to preview RAG slices.

## Downloads and limitations

Zero external dependencies. Uses BPE-like heuristics, so exact counts may vary slightly by model tokenizer.

## Context Window Reference

| Model | Limit | Notes |
| --- | --- | --- |
| GPT-4o / o3 | 128K tokens | Heuristic estimate |
| Claude / Gemini | 200K / 1M tokens | Live % bar |

## Frequently asked questions

### Is the count exact?

It is a fast BPE-like heuristic (~1.15 tokens/CJK char, ~4 chars/ASCII token).

### Good RAG overlap?

10%–20% of chunk size prevents breaking meaning across boundaries.

### Are prompts uploaded?

No, everything runs locally.

## Related tools

- [Invisible Character Inspector](https://xingzuoshe.cn/en/development/invisible-chars.md): Zero-dependency detector and cleaner for zero-width spaces, BOM, NBSP and bidi control characters with smart-quote normalization.
- [Text Diff Checker](https://xingzuoshe.cn/en/development/text-diff.md): Compare two blocks of text or code locally with side-by-side or unified views, inline highlights and patch export.
- [Markdown Live Preview & Export](https://xingzuoshe.cn/en/development/markdown-preview.md): Edit and preview Markdown side by side with DOMPurify sanitization, HTML/.md export and clean PDF print styles.
