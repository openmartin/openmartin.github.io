---
title: "Expense Splitter & AA Calculator"
description: "Zero-dependency group bill splitter using exact integer-cent math and a greedy minimum-transfer solver with CSV and JSON drafts."
url: "https://xingzuoshe.cn/en/office/expense-splitter/"
lang: "en"
category: "Office & files"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Expense Splitter & AA Calculator

> Zero-dependency group bill splitter using exact integer-cent math and a greedy minimum-transfer solver with CSV and JSON drafts.

- **Interactive tool**: https://xingzuoshe.cn/en/office/expense-splitter/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Pick a currency and add/remove participants.
2. Record each expense with payer, amount and participating members.
3. Copy the minimum-transfer plan, export CSV or save a JSON draft.

## Downloads and limitations

Zero external dependencies. Remainder cents are distributed deterministically so balances always sum to zero.

## Algorithm

| Feature | Detail | Result |
| --- | --- | --- |
| Integer-cent math | Avoids float rounding drift | Balances sum to 0 |
| Greedy settlement | Pairs largest debtor/creditor | Fewer transfers |

## Frequently asked questions

### Exclude someone from a bill?

Uncheck them under Split between when adding the expense.

### Save for later?

Export a local JSON draft and import anytime.

### Multiple currencies?

Supports ¥, $, €, £ and R$.

## Related tools

- [Invoice & Quote Generator](https://xingzuoshe.cn/en/office/invoice-generator.md): Zero-dependency invoice, receipt and quote builder with tax/discount totals, JSON draft save/load and clean print-to-PDF layout.
- [Mortgage & Loan Calculator](https://xingzuoshe.cn/en/office/loan-interest.md): Zero-dependency mortgage calculator comparing equal payment vs equal principal with donut & stacked bar charts and CSV schedule export.
- [Random Wheel Picker & Team Shuffler](https://xingzuoshe.cn/en/office/random-picker.md): Zero-dependency prize wheel and random team generator powered by cryptographically fair crypto.getRandomValues.
