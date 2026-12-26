---
title: "Random Number, Dice & Coin Flip"
description: "Generate unbiased unique or sorted random numbers, roll tabletop polyhedral dice (D4–D100) with modifiers, and flip 1–100 fair coins using Web Crypto locally."
url: "https://xingzuoshe.cn/en/office/random-generator/"
lang: "en"
category: "Office & files"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Random Number, Dice & Coin Flip

> Generate unbiased unique or sorted random numbers, roll tabletop polyhedral dice (D4–D100) with modifiers, and flip 1–100 fair coins using Web Crypto locally.

- **Interactive tool**: https://xingzuoshe.cn/en/office/random-generator/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. In Random Numbers, set min, max, and count, toggle unique or sorted output, click Generate, and copy results in one click.
2. Switch to Dice Roller to pick D4, D6, D8, D10, D12, D20, or D100, set dice count and modifier, and inspect per-die rolls, sum, and history.
3. Switch to Coin Flip to toss 1 to 100 coins at once and review live Heads/Tails counts and percentages.

## Downloads and limitations

Zero external dependencies; powered by browser crypto.getRandomValues with rejection sampling to eliminate modulo bias.

## Three cryptographically fair randomness tools

| Module | Supported options | Fairness mechanism |
| --- | --- | --- |
| Random Numbers | Any integer min/max, 1–1,000 results, unique & sorted toggles | Web Crypto API with rejection sampling to prevent modulo bias |
| Dice Roller | D4, D6, D8, D10, D12, D20, D100, 1–50 dice & ± modifier | Independent cryptographic roll per die with roll history |
| Coin Flip | Flip 1–100 coins at once with live Heads/Tails counts and % | Unbiased 50/50 sampling ideal for probability demos and decisions |

## Frequently asked questions

### Why use Web Crypto instead of Math.random()?

crypto.getRandomValues() draws from the OS cryptographic random generator, and pairing it with rejection sampling eliminates the subtle modulo bias present in naive remainder-based formulas.

### What happens if I ask for more unique numbers than exist in my range?

When Unique is checked, count cannot exceed (max − min + 1). The tool immediately warns you instead of looping or producing duplicates.

### How do I roll tabletop notation like 2d20+5 or 4d6?

Open Dice Roller, select D20 or D6, set Dice Count to 2 or 4, enter +5 (or 0) in Modifier, and click Roll to see each die, raw sum, and modified total.

## Related tools

- [Random Wheel Picker & Team Shuffler](https://xingzuoshe.cn/en/office/random-picker.md): Zero-dependency prize wheel and random team generator powered by cryptographically fair crypto.getRandomValues.
- [Strong Password Generator](https://xingzuoshe.cn/en/development/password-uuid.md): Zero-dependency cryptographic password generator with length slider, character toggles, ambiguous-char filter and live entropy meter.
- [UUID & NanoID Generator](https://xingzuoshe.cn/en/development/uuid-generator.md): Zero-dependency Web Crypto batch generator for UUID v4, time-ordered RFC 9562 UUID v7 and custom-length NanoID with uppercase, no-hyphen and TXT export.
