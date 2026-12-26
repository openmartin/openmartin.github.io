---
title: "IPv4 CIDR Subnet Calculator"
description: "Zero-dependency IPv4 subnet calculator computing network, broadcast, netmask, wildcard, usable host range and binary mask."
url: "https://xingzuoshe.cn/en/development/net-chmod-calc/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# IPv4 CIDR Subnet Calculator

> Zero-dependency IPv4 subnet calculator computing network, broadcast, netmask, wildcard, usable host range and binary mask.

- **Interactive tool**: https://xingzuoshe.cn/en/development/net-chmod-calc/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Enter an IPv4 CIDR like 192.168.10.42/24 or pick a preset (/24, /8, /20, /28, /30).
2. Inspect network, broadcast, netmask, wildcard, usable IP range and binary mask.
3. Click any output card to copy it immediately.

## Downloads and limitations

Zero external dependencies. Supports IPv4 /0 through /32 (with RFC rules for /31 and /32).

## Common chmod Modes

| Octal | Symbolic | Typical use |
| --- | --- | --- |
| 755 | rwxr-xr-x | Directories & scripts |
| 644 | rw-r--r-- | Static files & configs |

## Frequently asked questions

### How do I calculate an IPv4 CIDR subnet mask and host range?

Enter any CIDR notation such as 192.168.10.42/24 or pick a preset (/24, /20, /28, /30) to view network address, broadcast, netmask, wildcard mask, usable IPs, and binary mask.

### How are /31 and /32 subnets handled?

Point-to-point /31 subnets follow RFC 3021 (2 usable addresses) and /32 represents a single host route (1 usable address).

### Can I copy individual subnet results quickly?

Yes. Click any output card to copy the IP, netmask, or binary mask straight to your clipboard—100% locally with zero dependencies.

## Related tools

- [Linux chmod Calculator](https://xingzuoshe.cn/en/development/chmod-calculator.md): Zero-dependency interactive Linux permission calculator converting rwx checkboxes, octal numbers (e.g. 755) and symbolic strings with command copy.
- [Number Base Converter (BigInt)](https://xingzuoshe.cn/en/office/base-converter.md): Zero-dependency BigInt integer converter across bases 2–36 with live synchronized BIN, OCT, DEC, HEX, BASE32 and BASE36 copy cards.
- [cURL to Code Converter](https://xingzuoshe.cn/en/development/curl-converter.md): Zero-dependency cURL parser generating JavaScript fetch, Python requests, Go net/http and Java HttpClient snippets.
