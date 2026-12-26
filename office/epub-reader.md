---
title: "本地 EPUB 电子书阅读器"
description: "在浏览器本地直接打开无 DRM 的 .epub 电子书，支持目录与封面解析、滚动/单页/双页翻页、全书搜索、书签摘录、5 套护眼主题、排版自定义、进度记忆与全屏沉浸阅读。"
url: "https://xingzuoshe.cn/office/epub-reader/"
lang: "zh-CN"
category: "办公工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 本地 EPUB 电子书阅读器

> 在浏览器本地直接打开无 DRM 的 .epub 电子书，支持目录与封面解析、滚动/单页/双页翻页、全书搜索、书签摘录、5 套护眼主题、排版自定义、进度记忆与全屏沉浸阅读。

- **在线使用**: https://xingzuoshe.cn/office/epub-reader/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖入本地无 DRM 的 .epub 文件，或先点击「试读示例书」体验完整阅读功能。
2. 在顶部「Aa 排版」中切换上下滚动、单页翻页或双页对开模式，自定义 5 套主题、字体、字号、行距与页宽，并可按 F 键进入全屏阅读。
3. 使用左侧目录筛选、全书关键词检索与划词摘录书签（支持导出 .md 读书笔记及本章/全书 TXT），所有阅读进度与书签均自动保存在本地。

## 下载与限制

按需从 jsDelivr 加载 fflate 与 DOMPurify，所有解压与渲染均在浏览器本地完成；仅支持未加密、无 DRM 的标准 EPUB 2/3 文件。

## 导出与主题

| 功能 | 选项 | 说明 |
| --- | --- | --- |
| 阅读主题 | 亮色 / 护眼 / 暗色 | 支持字号与行距调节 |
| TXT 导出 | 本章 / 全书 | 自动剥离 HTML 标签 |

## 常见问题

### 支持有 DRM 加密的电子书吗？

不支持，仅支持无 DRM 加密的标准 EPUB 2/3 文件。

### 书籍内容安全吗？

不会上传服务器，章节 HTML 经 DOMPurify 净化后安全挂载。

### 支持键盘翻页吗？

支持使用键盘 ← / → 方向键切换上一章/下一章。

## 相关工具

- [Word (.docx) 转 Markdown](https://xingzuoshe.cn/office/docx-to-markdown.md): 在浏览器本地将 .docx 文档转换为整洁的 Markdown 或纯文本，并经 DOMPurify 安全净化预览。
- [PDF 纯文本提取与字数](https://xingzuoshe.cn/pdf/pdf-extract-text.md): 零 AI 模型毫秒级提取电子版 PDF 可选中文本、统计字数并导出 TXT。
- [Markdown 实时预览与导出](https://xingzuoshe.cn/development/markdown-preview.md): 分栏实时预览 Markdown，经 DOMPurify 安全净化，支持导出 HTML、.md 或直接打印为 PDF。
