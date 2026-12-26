---
title: "UUID & NanoID Generator"
description: "Zero-dependency Web Crypto batch generator for UUID v4, time-ordered RFC 9562 UUID v7 and custom-length NanoID with uppercase, no-hyphen and TXT export."
url: "https://xingzuoshe.cn/en/development/uuid-generator/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# UUID & NanoID Generator

> Zero-dependency Web Crypto batch generator for UUID v4, time-ordered RFC 9562 UUID v7 and custom-length NanoID with uppercase, no-hyphen and TXT export.

- **Interactive tool**: https://xingzuoshe.cn/en/development/uuid-generator/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Select UUID v4, UUID v7 (RFC 9562) or NanoID (custom 8–36 length).
2. Set batch count (1–50) and toggle Uppercase or Remove hyphens.
3. Copy individual IDs, Copy all or download as .txt.

## Downloads and limitations

Zero external downloads; powered by crypto.getRandomValues locally.

## UUID v4 vs UUID v7 vs NanoID

| Format | Properties | Best for |
| --- | --- | --- |
| UUID v4 | 122 random bits (36 chars) | General distributed IDs |
| UUID v7 (RFC 9562) | 48-bit ms timestamp + random | Database primary keys (sortable) |
| NanoID | Compact 21-char URL-safe | Short URLs & client keys |

## Frequently asked questions

### Why choose UUID v7 over v4?

UUID v7 is time-ordered, reducing B-tree index fragmentation in relational databases.

### Are these IDs cryptographically random?

Yes, generated locally via crypto.getRandomValues.

### Can I strip hyphens or download a batch?

Yes, toggle Remove hyphens / Uppercase or click Download .txt.

## Related tools

- [Strong Password Generator](https://xingzuoshe.cn/en/development/password-uuid.md): Zero-dependency cryptographic password generator with length slider, character toggles, ambiguous-char filter and live entropy meter.
- [Base64 Encoder & Data URI](https://xingzuoshe.cn/en/development/encode-hash.md): Zero-dependency local UTF-8 Base64 and URL-Safe encoder/decoder plus drag-and-drop file to Data URI converter.
- [SHA Hash & File Checksum](https://xingzuoshe.cn/en/development/hash-generator.md): Zero-dependency native Web Crypto generator computing SHA-256, SHA-512, SHA-384 and SHA-1 simultaneously for text or local files with checksum verification.
