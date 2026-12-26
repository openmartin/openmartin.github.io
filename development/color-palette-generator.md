---
title: "拾色器与配色色阶生成器"
description: "零依赖自由拾色器与配色方案工具：实时互转 HEX / RGB / HSL / OKLCH / CMYK，一键生成互补/类比/三分配色、Tailwind 50–950 色阶（含对比度标识）与 CSS 变量导出。"
url: "https://xingzuoshe.cn/development/color-palette-generator/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 拾色器与配色色阶生成器

> 零依赖自由拾色器与配色方案工具：实时互转 HEX / RGB / HSL / OKLCH / CMYK，一键生成互补/类比/三分配色、Tailwind 50–950 色阶（含对比度标识）与 CSS 变量导出。

- **在线使用**: https://xingzuoshe.cn/development/color-palette-generator/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 通过拾色器、色值输入框、屏幕吸管或「随机灵感色」选定主色，实时查看 HEX、RGB、HSL、OKLCH 与 CMYK 换算结果。
2. 在「配色方案」浏览互补、类比、三分、分裂互补与单色系搭配，点击任意色块一键复制 HEX 色值。
3. 在「50–950 色阶」查看每档色阶的白/黑文字 WCAG 对比度标识，并一键复制 :root CSS 变量、Tailwind 配置或 JSON。

## 下载与限制

零外部依赖，完全在浏览器本地计算。屏幕吸管（EyeDropper API）仅受桌面版 Chrome/Edge 等 Chromium 浏览器支持。

## 支持的色彩空间与导出格式

| 类别 | 涵盖内容 | 适用工作流 |
| --- | --- | --- |
| 五种色彩模型 | HEX、RGB、HSL、OKLCH、CMYK 实时双向同步 | 兼顾 Web CSS、现代感知均匀色域（OKLCH）与印刷参考 |
| 五种配色方案 | 互补色、类比色、三分配色、分裂互补与单色系 | 快速确定品牌主色、强调色与卡片辅助色 |
| Tailwind 50–950 色阶 | 11 档明暗色阶 + 白/黑文字 WCAG 对比度比值 | 直接用于设计系统令牌、按钮悬停态与无障碍校对 |
| 代码导出 | 一键复制 :root CSS 变量、Tailwind 配置或 JSON | 零手工整理直接粘贴进样式表或前端配置 |

## 常见问题

### 为什么推荐同时关注 OKLCH 色值？

相比传统的 HSL，OKLCH 是感知均匀的现代 CSS 色彩空间——相同亮度 L 下的不同色相在人眼中明暗更一致，非常适合生成跨色相且层次协调的 UI 按钮与主题色阶。

### 50–950 色阶卡片上的对比度数值代表什么？

每个色阶都基于 WCAG 2.1 相对亮度公式实时计算了搭配纯白文字和纯黑文字的对比度比值，帮助你一眼判断该背景色上应该用浅色字还是深色字才能满足 AA（≥4.5:1）可读性要求。

### 为什么部分浏览器看不到「屏幕吸管」按钮或点击提示不支持？

屏幕取色依赖浏览器原生的 EyeDropper API，目前主要在桌面版 Chrome、Edge 等 Chromium 内核浏览器中可用；Safari 与 Firefox 用户仍可自由使用拾色器和色值输入。

## 相关工具

- [WCAG 颜色对比度与格式转换](https://xingzuoshe.cn/development/color-contrast.md): 零依赖检测前景色与背景色的 WCAG 2.1 AA/AAA 对比度达标情况，同步换算 HEX/RGB/HSL/OKLCH。
- [图片取色与调色板](https://xingzuoshe.cn/images/image-color-picker.md): 零依赖提取图片主色调调色板、点击像素精确取色，支持 HEX / RGB / HSL / OKLCH 与屏幕吸管。
- [CSS 渐变、阴影与毛玻璃生成器](https://xingzuoshe.cn/development/css-generator.md): 零依赖可视化生成线性/径向渐变、box-shadow 与毛玻璃 backdrop-filter 效果，实时预览并一键复制 CSS。
