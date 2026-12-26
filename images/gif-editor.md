---
title: "GIF 动图编辑与拆帧"
description: "在浏览器本地对 GIF 变速、倒放、缩放调帧率，或一键拆解为 PNG 序列帧 ZIP 包。"
url: "https://xingzuoshe.cn/images/gif-editor/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# GIF 动图编辑与拆帧

> 在浏览器本地对 GIF 变速、倒放、缩放调帧率，或一键拆解为 PNG 序列帧 ZIP 包。

- **在线使用**: https://xingzuoshe.cn/images/gif-editor/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择本地 .gif 动图文件。
2. 选择「变速 / 倒放 / 缩放」或「拆解为 PNG 序列帧 ZIP」。
3. 点击「开始处理」，完成后预览并下载结果。

## 下载与限制

首次运行需下载 FFmpeg WASM 组件（约 30 MB 缓存）。较长高分辨率 GIF 耗时较久，建议控制尺寸与帧率。

## 处理模式对比

| 模式 | 输出 | 适合 |
| --- | --- | --- |
| 变速 / 倒放 / 缩放 | 优化调色板的新 GIF | 表情包瘦身与节奏调整 |
| 拆解为 PNG 序列帧 | 多张 PNG 打包 ZIP | 逐帧素材提取与二次剪辑 |

## 常见问题

### 为什么首次处理较慢？

首次运行需下载约 30 MB FFmpeg WASM 核心并缓存在浏览器中。

### 宽度填 0 是什么意思？

表示保持原图宽度（仅确保为偶数像素以兼容编码器）。

### 文件会传到服务器吗？

不会，全程在本地 Web Worker 中完成。

## 相关工具

- [视频转 GIF 动图](https://xingzuoshe.cn/video/video-to-gif.md): 截取视频片段并用 FFmpeg 两步调色板生成高清低体积 GIF，支持帧率与宽度调节。
- [图片批量压缩与缩放](https://xingzuoshe.cn/images/image-compressor.md): 批量按质量、最大边长或目标体积压缩 JPG、PNG、WebP、HEIC，并打包下载 ZIP。
- [视频压缩与片段裁剪](https://xingzuoshe.cn/video/video-compressor.md): 裁剪短视频时间段并按分辨率与 CRF 画质档位在本地压缩为 H.264 MP4。
