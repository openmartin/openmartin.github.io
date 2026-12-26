---
title: "Linux chmod Calculator"
description: "Zero-dependency interactive Linux permission calculator converting rwx checkboxes, octal numbers (e.g. 755) and symbolic strings with command copy."
url: "https://xingzuoshe.cn/en/development/chmod-calculator/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Linux chmod Calculator

> Zero-dependency interactive Linux permission calculator converting rwx checkboxes, octal numbers (e.g. 755) and symbolic strings with command copy.

- **Interactive tool**: https://xingzuoshe.cn/en/development/chmod-calculator/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Toggle Owner / Group / Other R/W/X checkboxes or type an octal value like 755, 644 or 600.
2. Or click one of the common permission presets.
3. Click the symbolic string or Copy command to paste into your terminal.

## Downloads and limitations

Zero external dependencies; covers standard 3-digit Unix permissions (000–777).

## Common Linux chmod presets

| Octal | Symbolic | Typical use |
| --- | --- | --- |
| 755 | rwxr-xr-x | Directories & executable scripts |
| 644 | rw-r--r-- | Regular config & web files |
| 600 / 400 | rw------- / r-------- | SSH private keys & secrets |

## Frequently asked questions

### What is the difference between 755 and 644?

755 includes execute permission (needed for directories and scripts), while 644 is for regular non-executable files.

### Why do SSH keys need 600 or 400?

OpenSSH rejects private keys readable by group or others.

### Can I type an octal number to update checkboxes?

Yes, checkboxes, symbolic notation and the chmod command stay in two-way sync.

## Related tools

- [IPv4 CIDR Subnet Calculator](https://xingzuoshe.cn/en/development/net-chmod-calc.md): Zero-dependency IPv4 subnet calculator computing network, broadcast, netmask, wildcard, usable host range and binary mask.
- [.gitignore Generator](https://xingzuoshe.cn/en/development/gitignore-generator.md): Zero-dependency builder combining 22 curated language, framework, IDE and OS templates with automatic rule deduplication.
- [Number Base Converter (BigInt)](https://xingzuoshe.cn/en/office/base-converter.md): Zero-dependency BigInt integer converter across bases 2–36 with live synchronized BIN, OCT, DEC, HEX, BASE32 and BASE36 copy cards.
