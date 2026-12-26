---
title: "LLM Token 计数与 RAG 分块"
description: "零依赖估算文本 Token 数量，对比 GPT/Claude/Gemini 上下文窗口占用，并预览 RAG 切块与重叠。"
url: "https://xingzuoshe.cn/development/llm-token-counter/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# LLM Token 计数与 RAG 分块

> 零依赖估算文本 Token 数量，对比 GPT/Claude/Gemini 上下文窗口占用，并预览 RAG 切块与重叠。

- **在线使用**: https://xingzuoshe.cn/development/llm-token-counter/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 粘贴 Prompt、文档或代码，实时查看 Token、字符、单词、行数与 UTF-8 字节数。
2. 对比主流模型上下文窗口占用比例。
3. 调整块大小与重叠字符数，预览 RAG 切片结果。

## 下载与限制

零外部依赖，采用近似 BPE 启发式算法估算，与各厂商官方 Tokenizer 可能有轻微差异。

## 常见模型上下文对比

| 模型 | 窗口上限 | 估算说明 |
| --- | --- | --- |
| GPT-4o / o3 | 128K tokens | 近似 BPE 估算 |
| Claude / Gemini | 200K / 1M tokens | 实时计算占用率 |

## 常见问题

### 估算结果与官方完全一致吗？

这是零依赖近似估算，中文按约 1.15 token/字、英文按约 4 字符/token 计算，适合快速预估。

### RAG 重叠设置多少合适？

常见取块大小的 10%–20%，避免语义在切点处被截断。

### 输入 Prompt 会上传吗？

不会，全程在本地浏览器内存计算。

## 相关工具

- [隐藏字符检测与清理](https://xingzuoshe.cn/development/invisible-chars.md): 零依赖检测并高亮零宽空格、BOM、不换行空格与双向控制符，一键清理并规范引号与空格。
- [文本差异对比](https://xingzuoshe.cn/development/text-diff.md): 在浏览器本地逐行和行内对比两段文本或代码，支持并排/统一视图与补丁复制。
- [Markdown 实时预览与导出](https://xingzuoshe.cn/development/markdown-preview.md): 分栏实时预览 Markdown，经 DOMPurify 安全净化，支持导出 HTML、.md 或直接打印为 PDF。
