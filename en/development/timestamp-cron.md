---
title: "Unix Timestamp & Date Calculator"
description: "Zero-dependency live Unix s/ms clock, multi-timezone & ISO 8601 converter plus ISO week number and workday difference calculator."
url: "https://xingzuoshe.cn/en/development/timestamp-cron/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Unix Timestamp & Date Calculator

> Zero-dependency live Unix s/ms clock, multi-timezone & ISO 8601 converter plus ISO week number and workday difference calculator.

- **Interactive tool**: https://xingzuoshe.cn/en/development/timestamp-cron/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Inspect live Unix seconds/ms or paste any timestamp to convert across multiple timezones and ISO 8601.
2. Pick any date/time on the right to get Unix seconds, milliseconds and ISO 8601.
3. Switch to ISO Week & Diff to check week numbers, day-of-year and workday gaps.

## Downloads and limitations

Zero external downloads. Automatically detects 10-digit seconds vs 13-digit milliseconds.

## Cron field ranges

| Field | Range | Operators |
| --- | --- | --- |
| Minute | 0–59 | * / , - |
| Hour | 0–23 | * / , - |
| Day / Month | 1–31 / 1–12 | * / , - |
| Weekday | 0–6 (0=Sun) | 7 maps to Sun |

## Frequently asked questions

### Seconds vs milliseconds?

Values below 1e12 are treated as seconds automatically.

### How is ISO week calculated?

ISO 8601 (Monday start; W01 contains the first Thursday).

### Supports 6-field Quartz Cron?

No—targets standard 5-field Cron syntax.

## Related tools

- [Cron Expression Parser](https://xingzuoshe.cn/en/development/cron-parser.md): Zero-dependency 5-field Cron expression validator with interactive field syntax reference, common presets and next 10 scheduled run times.
- [JWT Token Decoder](https://xingzuoshe.cn/en/development/jwt-decoder.md): Zero-dependency local JSON Web Token (JWT) inspector with color-coded segments, Header/Payload JSON and iat/nbf/exp expiry badges.
- [Unit & CSS Converter](https://xingzuoshe.cn/en/office/unit-converter.md): Zero-dependency converter for length, weight, temperature, area, speed, SI/IEC data storage matrices and CSS px ↔ rem / vw.
