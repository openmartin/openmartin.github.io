---
title: "Mermaid 图表编辑器"
description: "实时编写并预览 Mermaid 流程图、时序图、类图、ER 图与甘特图，导出 SVG 与 2x 高清 PNG。"
url: "https://xingzuoshe.cn/development/mermaid-editor/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Mermaid 图表编辑器

> 实时编写并预览 Mermaid 流程图、时序图、类图、ER 图与甘特图，导出 SVG 与 2x 高清 PNG。

- **在线使用**: https://xingzuoshe.cn/development/mermaid-editor/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择图表模板或直接在左侧输入 Mermaid 语法。
2. 切换主题实时查看右侧渲染结果。
3. 点击「导出 SVG」或「导出 PNG」保存图表。

## 下载与限制

首次加载需从 jsDelivr 获取 Mermaid 11；已开启 strict 安全模式并通过 DOMParser 安全挂载 SVG。

## 导出格式

| 格式 | 优势 | 适用 |
| --- | --- | --- |
| SVG | 矢量无限缩放、文件小 | 文档与博客配图 |
| PNG (2x) | 高清位图、通用兼容 | PPT 与社交分享 |

## 常见问题

### 图表安全吗？

已开启 Mermaid strict 模式并使用 DOMParser 安全插入节点，防止 XSS。

### 支持哪些图表类型？

内置流程图、时序图、类图、ER 图与甘特图模板，也支持其他 Mermaid 语法。

### 内容会上传吗？

不会，完全在浏览器内渲染。

## 相关工具

- [Markdown 实时预览与导出](https://xingzuoshe.cn/development/markdown-preview.md): 分栏实时预览 Markdown，经 DOMPurify 安全净化，支持导出 HTML、.md 或直接打印为 PDF。
- [在线画板与标注](https://xingzuoshe.cn/images/sketch-board.md): 零依赖轻量矢量草图画板，支持画笔、直线、箭头、矩形、椭圆、文字、橡皮擦，导出 PNG/SVG。
- [LaTeX 数学公式编辑器](https://xingzuoshe.cn/office/latex-formula-editor.md): 实时编写并渲染 LaTeX 数学公式，内置分式/根号/求和/积分/矩阵/希腊字母快捷按钮，导出透明 PNG 与矢量 SVG。
