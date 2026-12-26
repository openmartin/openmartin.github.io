---
title: "Markdown 实时预览与导出"
description: "分栏实时预览 Markdown，经 DOMPurify 安全净化，支持导出 HTML、.md 或直接打印为 PDF。"
url: "https://xingzuoshe.cn/development/markdown-preview/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Markdown 实时预览与导出

> 分栏实时预览 Markdown，经 DOMPurify 安全净化，支持导出 HTML、.md 或直接打印为 PDF。

- **在线使用**: https://xingzuoshe.cn/development/markdown-preview/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 在左侧编辑或打开本地 .md 文件，右侧实时渲染预览（手机端可切换视图）。
2. 查看字数、行数与预计阅读时长。
3. 点击复制 HTML、下载 .md/.html 或打印存为 PDF。

## 下载与限制

渲染结果经过 DOMPurify 严格净化以防止 XSS。首次使用按需加载 marked 与 DOMPurify 组件。

## 导出与安全说明

| 方式 | 特点 | 用途 |
| --- | --- | --- |
| 复制 / 下载 HTML | 经 DOMPurify 净化输出 | 博客发布与静态网页片段 |
| 下载 .md | 保留原始 Markdown 源码 | 本地备份与知识库归档 |
| 打印 / 存为 PDF | 打印样式自动隐藏界面与编辑器 | 输出干净排版的 PDF 文档 |

## 常见问题

### 输入 HTML 标签会有 XSS 风险吗？

所有渲染结果均先通过 DOMPurify 净化再插入 DOM，外链自动附带 rel="noopener noreferrer"。

### 如何保存为 PDF？

点击「打印 / 存为 PDF」，在系统打印对话框中将目标选为「另存为 PDF」即可。

### 能直接打开本站「PDF 转 Markdown」的结果吗？

可以，点击「打开 .md 文件」即可快速预览与再排版。

## 相关工具

- [Markdown 表格可视化编辑器](https://xingzuoshe.cn/office/markdown-table-editor.md): 零依赖可视化编辑表格、设置列对齐并从 CSV/TSV/Markdown 导入，导出 Markdown/HTML/CSV/LaTeX。
- [Mermaid 图表编辑器](https://xingzuoshe.cn/development/mermaid-editor.md): 实时编写并预览 Mermaid 流程图、时序图、类图、ER 图与甘特图，导出 SVG 与 2x 高清 PNG。
- [LaTeX 数学公式编辑器](https://xingzuoshe.cn/office/latex-formula-editor.md): 实时编写并渲染 LaTeX 数学公式，内置分式/根号/求和/积分/矩阵/希腊字母快捷按钮，导出透明 PNG 与矢量 SVG。
