---
title: "图片取色与调色板"
description: "零依赖提取图片主色调调色板、点击像素精确取色，支持 HEX / RGB / HSL / OKLCH 与屏幕吸管。"
url: "https://xingzuoshe.cn/images/image-color-picker/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 图片取色与调色板

> 零依赖提取图片主色调调色板、点击像素精确取色，支持 HEX / RGB / HSL / OKLCH 与屏幕吸管。

- **在线使用**: https://xingzuoshe.cn/images/image-color-picker/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择本地图片，自动提取主色数量可调的调色板。
2. 点击画布任意像素或色块，一键复制 HEX/RGB/HSL/OKLCH 色值。
3. 可一键复制 :root CSS 变量；支持 Chromium 浏览器屏幕吸管取色。

## 下载与限制

零外部依赖，完全本地运算。EyeDropper 屏幕吸管仅在 Chrome/Edge 等桌面 Chromium 浏览器可用。

## 格式说明

| 格式 | 示例 | 适用场景 |
| --- | --- | --- |
| HEX / RGB | #356b45 / rgb(53,107,69) | 常规设计稿与网页样式 |
| HSL / OKLCH | oklch(48% 0.08 150) | 现代 CSS 主题与感知均匀配色 |

## 常见问题

### 屏幕吸管为什么在某些浏览器里不显示？

EyeDropper API 目前主要由桌面端 Chrome/Edge 提供，其他浏览器仍可点击图片画布取色。

### 调色板最多提取多少种主色？

支持 4、6、8、12 种主色调，并可一键复制为 :root CSS 变量。

### 需要联网吗？

不需要，零外部依赖，完全在浏览器内存计算。

## 相关工具

- [WCAG 颜色对比度与格式转换](https://xingzuoshe.cn/development/color-contrast.md): 零依赖检测前景色与背景色的 WCAG 2.1 AA/AAA 对比度达标情况，同步换算 HEX/RGB/HSL/OKLCH。
- [CSS 渐变、阴影与毛玻璃生成器](https://xingzuoshe.cn/development/css-generator.md): 零依赖可视化生成线性/径向渐变、box-shadow 与毛玻璃 backdrop-filter 效果，实时预览并一键复制 CSS。
- [SVG 压缩与优化](https://xingzuoshe.cn/images/svg-optimizer.md): 在浏览器本地清理压缩 SVG 源码、移除冗余注释与脚本属性、调节坐标小数精度并实时预览体积缩减。
