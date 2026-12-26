---
title: "代码截图美化"
description: "将代码渲染为带语法高亮、渐变背景与 macOS 窗口框的 2x 高清 PNG 截图。"
url: "https://xingzuoshe.cn/images/code-screenshot/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 代码截图美化

> 将代码渲染为带语法高亮、渐变背景与 macOS 窗口框的 2x 高清 PNG 截图。

- **在线使用**: https://xingzuoshe.cn/images/code-screenshot/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 粘贴代码并选择编程语言（或自动识别）。
2. 切换主题、调整边距、窗口标题与是否显示行号。
3. 点击「下载 PNG」或「复制图片」用于文章或分享。

## 下载与限制

首次使用需从 jsDelivr 加载 highlight.js 与 DOMPurify；渲染时仅提取纯文本 token，不执行任何脚本。

## 输出方式对比

| 方式 | 特点 | 兼容 |
| --- | --- | --- |
| 下载 PNG | 2x 高清无损图 | 所有浏览器 |
| 复制图片 | 直接粘贴到文档/聊天 | 支持 ClipboardItem 的浏览器 |

## 常见问题

### 代码中含 HTML/script 标签安全吗？

安全，高亮输出经 DOMPurify 清洗并只提取文本 token 绘制到 Canvas，不会执行脚本。

### 支持自动识别语言吗？

支持，也可手动指定 JS/TS/Python/Go/Rust/Java/SQL/CSS 等。

### 能导出透明或浅色背景吗？

内置「浅纸」浅色主题以及森林、午夜、日落三种渐变主题。

## 相关工具

- [截图套壳与样机生成](https://xingzuoshe.cn/images/device-mockup.md): 零依赖浏览器本地样机工作台：提供 12 款精细设备与窗口外壳、2.5D 立体倾角、魔法自动取色与 Mesh 流体背景、CleanShot 内边距补边、营销标题与 1×/2×/3× 高清导出。
- [Markdown 实时预览与导出](https://xingzuoshe.cn/development/markdown-preview.md): 分栏实时预览 Markdown，经 DOMPurify 安全净化，支持导出 HTML、.md 或直接打印为 PDF。
- [LaTeX 数学公式编辑器](https://xingzuoshe.cn/office/latex-formula-editor.md): 实时编写并渲染 LaTeX 数学公式，内置分式/根号/求和/积分/矩阵/希腊字母快捷按钮，导出透明 PNG 与矢量 SVG。
