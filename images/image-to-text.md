---
title: "图片中文字识别"
description: "PP-OCRv6 small 识别中文、英文和数字。"
url: "https://xingzuoshe.cn/images/image-to-text/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 图片中文字识别

> PP-OCRv6 small 识别中文、英文和数字。

- **在线使用**: https://xingzuoshe.cn/images/image-to-text/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖入或选择图片，在预览中确认文字方向。
2. 点击“开始识别文字”，等待模型加载和识别完成。
3. 对照原图校对文字，下载修改后的 TXT，或导出含区域坐标和置信度的原始识别 JSON。

## 下载与限制

复杂排版和手写体可能识别错误，不保留原始排版。

## 导出格式对比

| 格式 | 包含内容 | 适用场景 |
| --- | --- | --- |
| 纯文本 (TXT) | 经你校对修改后的全部识别文字 | 复制截图文字、整理笔记、提取合同或说明书段落 |
| 识别结果 (JSON) | 原始识别文本、各区域坐标框与置信度分数 | 开发者做定位分析、批处理校验或自定义排版还原 |

## 常见问题

### 支持哪些语言？能识别手写文字吗？

工具基于 PP-OCRv6 small 模型，针对简体/繁体中文、英文字母和数字印刷体优化。潦草手写体、艺术字或极低分辨率模糊图片容易识别出错，建议使用清晰截图或扫描图。

### 超大分辨率的图片上传后会失败吗？

不会直接失败。超过 4000 万像素的图片会在本地自动等比缩小后再进行文字识别，避免浏览器内存溢出，同时图片全程不离开你的设备。

### 识别后的文本会保留原来的多栏排版吗？

不会保留原始版面布局。如果你需要按版面提取段落、表格和插图并生成结构化文档，建议使用「PDF 转 Markdown」或「图片提取表格」。

## 相关工具

- [PDF 转 Markdown](https://xingzuoshe.cn/pdf/pdf-to-markdown.md): 逐页识别 PDF 文字与表格，下载 Markdown 或打包导出图片。
- [图片提取表格](https://xingzuoshe.cn/images/image-to-table.md): 快速或精确识别表格，预览并导出 Excel、Markdown。
- [文本批量处理](https://xingzuoshe.cn/office/text-utilities.md): 零依赖在浏览器本地完成文本行去重、升降序/数字/长度排序、反转、去空行、批量前后缀包裹与命名风格转换（camel/snake/kebab）。
