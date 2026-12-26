---
title: "视频旋转、镜像与变速"
description: "纠正手机拍反视频（90°/180°/270°）、水平/垂直翻转及 0.5×–2× 变速导出 MP4。"
url: "https://xingzuoshe.cn/video/video-transform/"
lang: "zh-CN"
category: "视频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 视频旋转、镜像与变速

> 纠正手机拍反视频（90°/180°/270°）、水平/垂直翻转及 0.5×–2× 变速导出 MP4。

- **在线使用**: https://xingzuoshe.cn/video/video-transform/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择最多 200 MB 的视频文件。
2. 设置旋转角度、镜像翻转与播放倍速。
3. 点击「开始处理」，预览后下载 MP4。

## 下载与限制

复用本地 FFmpeg 组件（约 32 MB 缓存），单线程转码适合短视频。

## 视频变换参数

| 选项 | 支持范围 | 输出 |
| --- | --- | --- |
| 旋转 | 90°/180°/270° | H.264 MP4 |
| 镜像 | 水平/垂直 | 保持音画同步 |
| 倍速 | 0.5×–2× | 自动适配音调 |

## 常见问题

### 需要重下载 FFmpeg 吗？

不需要，与本站其他音视频工具共用约 32 MB 缓存。

### 为什么建议短视频？

浏览器单线程 WASM 处理大文件较慢。

### 音频速度会跟着变吗？

会，通过 atempo 滤镜同步变速。

## 相关工具

- [视频压缩与片段裁剪](https://xingzuoshe.cn/video/video-compressor.md): 裁剪短视频时间段并按分辨率与 CRF 画质档位在本地压缩为 H.264 MP4。
- [HEVC 转 MP4](https://xingzuoshe.cn/video/hevc-to-mp4.md): 将 H.265 视频转为 H.264 MP4。
- [视频逐帧截封面与故事板](https://xingzuoshe.cn/video/video-frame-capture.md): 无需下载 FFmpeg，精准截取原分辨率无黑边封面或生成多帧故事板并打包 ZIP。
