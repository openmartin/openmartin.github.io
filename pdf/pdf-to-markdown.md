---
title: "PDF 转 Markdown"
description: "逐页识别 PDF 文字与表格，下载 Markdown 或打包导出图片。"
url: "https://xingzuoshe.cn/pdf/pdf-to-markdown/"
lang: "zh-CN"
category: "PDF工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF 转 Markdown

> 逐页识别 PDF 文字与表格，下载 Markdown 或打包导出图片。

- **在线使用**: https://xingzuoshe.cn/pdf/pdf-to-markdown/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择最多 100 MB、50 页的 PDF，载入后可翻页预览原稿。
2. 点击「开始转换」。识别期间可继续翻页，手机上可在「PDF 原页」和「本页 Markdown」之间切换。
3. 对照原稿校对识别结果。转换完成后可复制全文、单独下载 Markdown，或下载包含 Markdown 和已识别图片的 ZIP。

## 下载与限制

公式会跳过，Markdown 表格不保留跨行或跨列合并。请核对多栏文档、复杂表格和低清扫描件。加密 PDF 需先解密。

## 导出方式与模型组成对比

| 选项 / 组件 | 输出或体积说明 | 适用场景 |
| --- | --- | --- |
| 复制本页 / 复制全文 | 纯文本 Markdown，即时复制到剪贴板 | 快速粘贴到笔记软件、文档编辑器或 AI 对话框 |
| 下载 Markdown (.md) | 单个 Markdown 文档，保留标题、段落与表格 | 归档到 Obsidian、Notion、Git 仓库或知识库 |
| 下载 Markdown 和图片 (ZIP) | 含 .md 与相对路径 PNG 插图（无图时仅含 .md） | 保留配图与版面插图的完整文档离线归档 |
| 版面与文字模型 | Docling Heron INT8 (~68.5 MB) + PP-OCRv6 (~31.2 MB) | 常规文字与版面识别，遇到表格时按需再加载 TableFormer (~381.5 MB) |

## 常见问题

### 扫描版 PDF（纯图片页面）也能转成 Markdown 吗？

可以。工具会逐页进行版面分析与 OCR 识别，无论是可复制文本的 PDF 还是扫描件图片页面都能提取文字与表格。低清扫描件、倾斜页面或多栏复杂排版建议对照左侧原页逐页校对。

### 为什么导出结果里数学公式消失了，或复杂表格结构变平了？

当前流程会跳过数学公式，且标准 Markdown 表格语法本身不支持跨行或跨列合并单元格。如果文档以复杂表格为主，建议将单页截图后使用「图片提取表格」导出保留合并单元格的 Excel。

### 导出的 ZIP 压缩包解压后图片无法显示怎么办？

ZIP 中的 Markdown 使用相对路径引用同目录下的 PNG 图片。请完整解压 ZIP 并保持原有文件夹结构，不要只单独拖出 .md 文件。

### 加密或带密码保护的 PDF 为什么无法转换？

为了保证本地解析安全，工具无法绕过 PDF 密码保护。请先使用系统预览或 PDF 阅读器移除打开密码后，再重新载入转换。

## 相关工具

- [PDF 纯文本提取与字数](https://xingzuoshe.cn/pdf/pdf-extract-text.md): 零 AI 模型毫秒级提取电子版 PDF 可选中文本、统计字数并导出 TXT。
- [PDF 转图片](https://xingzuoshe.cn/pdf/pdf-to-images.md): 将 PDF 页面渲染为 PNG、JPG 或 WebP 图片，支持选页导出与打包 ZIP。
- [图片提取表格](https://xingzuoshe.cn/images/image-to-table.md): 快速或精确识别表格，预览并导出 Excel、Markdown。
