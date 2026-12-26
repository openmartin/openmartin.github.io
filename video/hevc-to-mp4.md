---
title: "HEVC 转 MP4"
description: "将 H.265 视频转为 H.264 MP4。"
url: "https://xingzuoshe.cn/video/hevc-to-mp4/"
lang: "zh-CN"
category: "视频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# HEVC 转 MP4

> 将 H.265 视频转为 H.264 MP4。

- **在线使用**: https://xingzuoshe.cn/video/hevc-to-mp4/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择最多 200 MB 的 MP4、MOV、MKV 或 HEVC 文件。
2. 选择尺寸并开始转码。
3. 试听播放结果，下载 MP4。

## 下载与限制

首次下载约 32 MB 的 FFmpeg 引擎，无 AI 模型。仅保留第一路视频及音频，输出 H.264 / AAC。浏览器转码较慢，建议短视频。

## 输出尺寸与编码特性对比

| 设置 / 特性 | 输出规格 | 适用场景 |
| --- | --- | --- |
| 保持原尺寸 | 保留原始分辨率 · H.264 视频 + AAC 音频 | 追求画质完整、时长较短的高清片段 |
| 长边最多 1920 像素 | 将 4K 等超高分辨率等比缩至 1080p 以内 | 明显加快浏览器转码速度、减小文件体积以便分享 |
| 引擎下载 | 首次约 32 MB FFmpeg 组件（无 AI 模型） | 浏览器允许时自动缓存，后续打开无需重复下载 |

## 常见问题

### 为什么 iPhone、GoPro 或相机拍的视频在 Windows 或软件里只有声音没画面？

许多新设备默认采用 HEVC（H.265）编码以节省空间，而部分 Windows 播放器、老旧浏览器或剪辑软件缺少 HEVC 解码器。将其转为通用 H.264 / AAC 的 MP4 后几乎所有设备都能直接播放。

### 为什么在浏览器里转码速度比桌面软件慢？

工具通过浏览器内的 FFmpeg WebAssembly 在本机 CPU 上完成转码，以换取“免安装、不上传视频”的隐私与便捷性。因此更适合 200 MB 以内的短视频，4K 视频建议选择「长边最多 1920 像素」以大幅提速。

### 原视频包含多音轨或内封字幕会保留吗？

不会。为了保证输出兼容性，转码仅保留第一路视频轨和第一路音频轨，多余音轨与内封字幕轨不会被复制到输出的 MP4 中。

## 相关工具

- [视频压缩与片段裁剪](https://xingzuoshe.cn/video/video-compressor.md): 裁剪短视频时间段并按分辨率与 CRF 画质档位在本地压缩为 H.264 MP4。
- [视频提取音频](https://xingzuoshe.cn/video/video-to-audio.md): 从视频中本地提取 MP3、M4A 或 WAV 音频，支持 16 kHz 单声道直接转文字。
- [视频旋转、镜像与变速](https://xingzuoshe.cn/video/video-transform.md): 纠正手机拍反视频（90°/180°/270°）、水平/垂直翻转及 0.5×–2× 变速导出 MP4。
