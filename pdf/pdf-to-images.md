---
title: "PDF 转图片"
description: "将 PDF 页面渲染为 PNG、JPG 或 WebP 图片，支持选页导出与打包 ZIP。"
url: "https://xingzuoshe.cn/pdf/pdf-to-images/"
lang: "zh-CN"
category: "PDF工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF 转图片

> 将 PDF 页面渲染为 PNG、JPG 或 WebP 图片，支持选页导出与打包 ZIP。

- **在线使用**: https://xingzuoshe.cn/pdf/pdf-to-images/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择最多 100 MB、50 页的 PDF 文件，载入后查看总页数。
2. 选择输出格式（PNG / JPG / WebP）、清晰度倍率（1× / 1.5× / 2×）及可选页码范围。
3. 点击「开始转换」，在缩略图卡片中逐页下载，或一键打包下载全部图片 ZIP。

## 下载与限制

单边渲染上限为 4096 像素以防止内存溢出。JPG 自动以白色填充背景。加密 PDF 需先移除密码后再使用。

## 输出格式与清晰度倍率对比

| 选项 | 画质与体积特点 | 适用场景 |
| --- | --- | --- |
| PNG（无损） | 文字边缘锐利无压缩噪点，体积相对较大 | 文档截图、表格图片、需要后续 OCR 或印刷排版 |
| JPG（90% 质量） | 自动白色背景，体积明显更小 | 照片型 PDF、微信或邮件快速分享 |
| WebP（90% 质量） | 兼顾清晰度与小体积 | 网页展示、博客插图与文档预览 |
| 1× / 1.5× / 2× 倍率 | 1× 约 72 DPI 基准，2× 更高清（单边上限 4096 px） | 屏幕浏览选 1×/1.5×，细节放大或打印选 2× |

## 常见问题

### 可以只转换 PDF 中的某几页吗？

可以。在「页码范围」中输入单页或区间，例如 1-3, 5, 8-10，支持中英文逗号和自动去重排序；留空则导出全部页面。

### 为什么超过 4096 像素的超大页面会被自动缩放？

浏览器 Canvas 受显存与内存限制，单边限制在 4096 像素可防止渲染 2× 大尺寸图纸时标签页崩溃，同时保持足够清晰的阅读效果。

### 需要上传 PDF 或下载体积庞大的 AI 模型吗？

不需要。PDF 转图片仅按需加载轻量级 PDF.js 与打包组件，零 AI 模型下载，全程在本地浏览器完成渲染与 ZIP 打包。

## 相关工具

- [图片合并转 PDF](https://xingzuoshe.cn/pdf/images-to-pdf.md): 将多张 JPG、PNG、WebP 或 HEIC 图片排序合并为单个 PDF，支持 A4、Letter 与自适应尺寸。
- [PDF 合并](https://xingzuoshe.cn/pdf/pdf-merge-split.md): 在浏览器本地将多份 PDF 合并为单个文档，支持拖拽或箭头调整顺序，绝不上传文件。
- [图片格式转换](https://xingzuoshe.cn/images/image-format-converter.md): JPG、PNG、WebP、GIF、AVIF、HEIC、HEIF、TIFF 转 JPG / PNG / WebP。
