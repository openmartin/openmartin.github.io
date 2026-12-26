---
title: "WCAG 颜色对比度与格式转换"
description: "零依赖检测前景色与背景色的 WCAG 2.1 AA/AAA 对比度达标情况，同步换算 HEX/RGB/HSL/OKLCH。"
url: "https://xingzuoshe.cn/development/color-contrast/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# WCAG 颜色对比度与格式转换

> 零依赖检测前景色与背景色的 WCAG 2.1 AA/AAA 对比度达标情况，同步换算 HEX/RGB/HSL/OKLCH。

- **在线使用**: https://xingzuoshe.cn/development/color-contrast/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择或输入前景色与背景色 HEX 值，或点击「互换」。
2. 查看对比度比值及 AA/AAA 正文与大号文字达标徽章。
3. 参考下方 RGB/HSL/OKLCH 换算结果调整配色。

## 下载与限制

零外部依赖，遵循 WCAG 2.1 相对亮度计算公式。

## WCAG 2.1 标准

| 等级 | 正文 (≥) | 大号文本 (≥) |
| --- | --- | --- |
| AA 级 | 4.5 : 1 | 3.0 : 1 |
| AAA 级 | 7.0 : 1 | 4.5 : 1 |

## 常见问题

### 什么是大号文本？

通常指 ≥ 24px 常规文字或 ≥ 18.66px 加粗文字。

### 支持 OKLCH 吗？

支持，自动展示前景色与背景色的 RGB、HSL 与 OKLCH。

### 需要下载外部库吗？

不需要，零外部依赖。

## 相关工具

- [拾色器与配色色阶生成器](https://xingzuoshe.cn/development/color-palette-generator.md): 零依赖自由拾色器与配色方案工具：实时互转 HEX / RGB / HSL / OKLCH / CMYK，一键生成互补/类比/三分配色、Tailwind 50–950 色阶（含对比度标识）与 CSS 变量导出。
- [图片取色与调色板](https://xingzuoshe.cn/images/image-color-picker.md): 零依赖提取图片主色调调色板、点击像素精确取色，支持 HEX / RGB / HSL / OKLCH 与屏幕吸管。
- [CSS 渐变、阴影与毛玻璃生成器](https://xingzuoshe.cn/development/css-generator.md): 零依赖可视化生成线性/径向渐变、box-shadow 与毛玻璃 backdrop-filter 效果，实时预览并一键复制 CSS。
