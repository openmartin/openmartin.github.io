---
title: "Typing Speed Test (WPM)"
description: "Test typing speed and accuracy (WPM & CPM) locally with 15/30/60/120s timers, English, Chinese, Japanese, and Code word banks, live mistake highlighting, and personal bests."
url: "https://xingzuoshe.cn/en/office/typing-test/"
lang: "en"
category: "Office & files"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Typing Speed Test (WPM)

> Test typing speed and accuracy (WPM & CPM) locally with 15/30/60/120s timers, English, Chinese, Japanese, and Code word banks, live mistake highlighting, and personal bests.

- **Interactive tool**: https://xingzuoshe.cn/en/office/typing-test/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Choose a test duration (15, 30, 60, or 120 seconds) and corpus mode (English, Chinese, Japanese, or Programming Code).
2. Start typing in the input area to trigger the timer automatically—correct characters highlight green, typos highlight red, and IME composition is handled cleanly.
3. Review net WPM, CPM, accuracy, and your local best score when time expires, then click Restart anytime.

## Downloads and limitations

Zero external dependencies; runs strictly in your browser. Best WPM scores are stored per language in localStorage.

## Typing metrics and practice corpora

| Metric / Mode | How it works | Good benchmark |
| --- | --- | --- |
| Net WPM | Correct characters ÷ 5 ÷ elapsed minutes | 40–60 WPM for everyday work; 70–100+ WPM for fast touch typing |
| CPM | Correct characters typed per minute | More intuitive for Chinese, Japanese, and symbol-heavy coding |
| 4 Language Modes | English words, Chinese phrases, Japanese terms, and JS/TS code | Practice everyday prose or programming brackets and syntax |

## Frequently asked questions

### Does it handle Chinese and Japanese IME composition properly?

Yes. The test listens to browser compositionstart and compositionend events so pending Pinyin or Kana candidates are not marked as typos before you commit them.

### Why show both WPM and CPM?

Standard English typing tests define one word as five characters (WPM), while Chinese, Japanese, and code snippets are often measured directly in characters per minute (CPM).

### Where are my personal best WPM scores stored?

Best WPM scores are saved per language corpus in your browser’s localStorage—no account required and nothing is uploaded.

## Related tools

- [Keyboard & Mouse Tester](https://xingzuoshe.cn/en/office/hardware-test.md): Zero-dependency visual QWERTY keyboard key/code tester plus SVG mouse button, side-button, scroll wheel, double-click and polling rate (Hz) check.
- [Text Batch Utilities](https://xingzuoshe.cn/en/office/text-utilities.md): Zero-dependency local line deduplication, sorting, reversing, blank-line cleanup, prefix/suffix wrapping and camel/snake/kebab case conversion.
- [Visual Countdown Timer & Stopwatch](https://xingzuoshe.cn/en/office/timer-stopwatch.md): Full-screen visual progress countdown timer, millisecond lap stopwatch with CSV export, and HIIT interval timer featuring live browser-tab countdown and Web Audio chimes.
