---
title: "URL Encoder & Query Parser"
description: "Zero-dependency live URL percent-encoding/decoding with an automatic Query string key-value parameter table."
url: "https://xingzuoshe.cn/en/development/url-encoder/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# URL Encoder & Query Parser

> Zero-dependency live URL percent-encoding/decoding with an automatic Query string key-value parameter table.

- **Interactive tool**: https://xingzuoshe.cn/en/development/url-encoder/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Choose Encode or Decode and paste any URL or query string (or load the sample).
2. Inspect the live output alongside the parsed Query parameter table below.
3. Use Swap to round-trip or Copy to grab the result.

## Downloads and limitations

Zero external downloads; runs entirely locally in your browser.

## Common URL-encoded characters

| Character | Encoded | Notes |
| --- | --- | --- |
| Space | %20 / + | Query strings often use + or %20 |
| UTF-8 text | %E6%98%9F... | Each UTF-8 byte becomes %XX |
| & / = / ? | %26 / %3D / %3F | Prevents breaking query separators |

## Frequently asked questions

### Does it parse query parameters automatically?

Yes, any URL or query string populates the key-value table below.

### Are plus signs decoded as spaces?

Yes, compatible with form-encoded query strings.

### Are URLs with tokens sent to a server?

Never, everything runs locally in your browser.

## Related tools

- [Base64 Encoder & Data URI](https://xingzuoshe.cn/en/development/encode-hash.md): Zero-dependency local UTF-8 Base64 and URL-Safe encoder/decoder plus drag-and-drop file to Data URI converter.
- [cURL to Code Converter](https://xingzuoshe.cn/en/development/curl-converter.md): Zero-dependency cURL parser generating JavaScript fetch, Python requests, Go net/http and Java HttpClient snippets.
- [JWT Token Decoder](https://xingzuoshe.cn/en/development/jwt-decoder.md): Zero-dependency local JSON Web Token (JWT) inspector with color-coded segments, Header/Payload JSON and iat/nbf/exp expiry badges.
