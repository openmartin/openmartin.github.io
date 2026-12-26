---
title: "Color Picker & Palette Shade Generator"
description: "Convert HEX, RGB, HSL, OKLCH, and CMYK colors live, generate 5 color harmonies and Tailwind 50–950 shade scales with WCAG contrast badges, and copy CSS/Tailwind/JSON."
url: "https://xingzuoshe.cn/en/development/color-palette-generator/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Color Picker & Palette Shade Generator

> Convert HEX, RGB, HSL, OKLCH, and CMYK colors live, generate 5 color harmonies and Tailwind 50–950 shade scales with WCAG contrast badges, and copy CSS/Tailwind/JSON.

- **Interactive tool**: https://xingzuoshe.cn/en/development/color-palette-generator/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Pick a base color via the color picker, text input, screen eyedropper, or Random Inspiration to inspect synchronized HEX, RGB, HSL, OKLCH, and CMYK values.
2. Explore Complementary, Analogous, Triadic, Split-Complementary, and Monochromatic harmonies and click any swatch to copy its HEX code.
3. Inspect Tailwind 50–950 shades with black/white WCAG contrast badges, then copy :root CSS variables, Tailwind config, or JSON.

## Downloads and limitations

Zero external dependencies; all color math runs locally. The screen EyeDropper API is supported primarily in desktop Chromium browsers.

## Color spaces, harmonies, and developer exports

| Feature | What is generated | Best for |
| --- | --- | --- |
| 5 Color Formats | Live synchronized HEX, RGB, HSL, OKLCH, and CMYK values | Bridging web CSS, perceptual OKLCH tokens, and print reference |
| 5 Color Harmonies | Complementary, Analogous, Triadic, Split-Complementary, Monochromatic | Picking cohesive brand accents, surfaces, and highlights |
| Tailwind 50–950 Scale | 11-step lightness ramp with white/black WCAG contrast badges | Building accessible UI states and design tokens |
| One-click Code Export | :root CSS variables, Tailwind config object, or JSON | Dropping generated palettes directly into your codebase |

## Frequently asked questions

### Why does the tool include OKLCH alongside HEX and HSL?

OKLCH is a perceptually uniform modern CSS color space where equal lightness (L) looks consistently bright across different hues, making it far better for harmonious UI ramps than HSL.

### What do the contrast ratios on each 50–950 shade mean?

Each swatch computes WCAG 2.1 contrast ratios against pure white and pure black text so you can immediately tell which foreground text meets AA (≥4.5:1) readability.

### Why is the screen eyedropper unavailable in some browsers?

Screen color picking relies on the native EyeDropper API, currently supported primarily in desktop Chromium browsers (Chrome, Edge, Brave). Color inputs and pickers work everywhere.

## Related tools

- [WCAG Contrast Checker](https://xingzuoshe.cn/en/development/color-contrast.md): Zero-dependency WCAG 2.1 AA/AAA color contrast checker with live text preview and HEX/RGB/HSL/OKLCH conversion.
- [Image Color Picker & Palette](https://xingzuoshe.cn/en/images/image-color-picker.md): Zero-dependency dominant palette extractor and pixel picker with HEX, RGB, HSL, OKLCH copy, CSS variables and screen eyedropper.
- [CSS Gradient, Shadow & Glass Generator](https://xingzuoshe.cn/en/development/css-generator.md): Zero-dependency visual generator for linear/radial gradients, box-shadow and glassmorphism backdrop-filter CSS.
