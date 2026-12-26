---
title: "PDF 拆分与提取"
description: "在浏览器本地提取指定页、按页码区间拆分为多份 PDF 或逐页拆分，并支持打包下载 ZIP。"
url: "https://xingzuoshe.cn/pdf/pdf-split/"
lang: "zh-CN"
category: "PDF工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF 拆分与提取

> 在浏览器本地提取指定页、按页码区间拆分为多份 PDF 或逐页拆分，并支持打包下载 ZIP。

- **在线使用**: https://xingzuoshe.cn/pdf/pdf-split/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖入或选择单个不超过 100 MB 的 PDF 文件，查看总页数。
2. 选择拆分方式（提取指定页、按范围拆分为多个 PDF 或每页拆分）并输入页码范围。
3. 点击「开始拆分」，逐份下载或一键打包下载全部 PDF（ZIP）。

## 下载与限制

仅在浏览器本地处理，不上传服务器。首次使用按需加载 pdf-lib 与 fflate 组件。加密 PDF 需先移除密码后再拆分。

## 三种 PDF 拆分模式对比

| 拆分模式 | 输入示例 | 输出形式 |
| --- | --- | --- |
| 提取指定页为一个 PDF | 1-3, 5 | 合并为 1 个 PDF |
| 按范围拆分为多个 PDF | 1-3; 4-6; 7 | 每组 1 个 PDF + ZIP |
| 每页拆分为独立 PDF | 无需输入 | 每页 1 个 PDF + ZIP |

## 常见问题

### PDF 会上传到服务器吗？

不会，所有页面复制与打包均在当前浏览器内存中完成。

### 支持一次拆分加密 PDF 吗？

加密 PDF 需先移除密码保护，再进行提取或拆分。

### 拆出多个文件怎么快速下载？

生成 2 个及以上 PDF 时会自动显示「打包下载全部 PDF（ZIP）」按钮。

## 相关工具

- [PDF 合并](https://xingzuoshe.cn/pdf/pdf-merge-split.md): 在浏览器本地将多份 PDF 合并为单个文档，支持拖拽或箭头调整顺序，绝不上传文件。
- [PDF 页面整理](https://xingzuoshe.cn/pdf/pdf-organizer.md): 可视化旋转、排序、复制或删除 PDF 页面并导出新文档，完全在本地运行。
- [PDF 转图片](https://xingzuoshe.cn/pdf/pdf-to-images.md): 将 PDF 页面渲染为 PNG、JPG 或 WebP 图片，支持选页导出与打包 ZIP。
