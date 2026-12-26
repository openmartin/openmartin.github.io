---
title: "多轨音频合并拼接"
description: "基于本地 FFmpeg WASM 将多段 MP3、M4A、WAV、OGG 或 FLAC 按顺序无缝拼接并可调节音量。"
url: "https://xingzuoshe.cn/audio/audio-merge/"
lang: "zh-CN"
category: "音频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 多轨音频合并拼接

> 基于本地 FFmpeg WASM 将多段 MP3、M4A、WAV、OGG 或 FLAC 按顺序无缝拼接并可调节音量。

- **在线使用**: https://xingzuoshe.cn/audio/audio-merge/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 添加 2 至 20 段音频文件，用箭头调整播放顺序。
2. 选择输出格式（MP3/M4A/WAV）、比特率与音量倍率。
3. 点击「开始合并音频」，试听后下载合并文件。

## 下载与限制

复用本地约 32 MB FFmpeg 组件缓存；大体积无损文件合并耗时较长。

## 输出格式对比

| 格式 | 音质 | 体积 |
| --- | --- | --- |
| MP3 | 通用有损压缩 | 较小 |
| WAV | 无损 PCM | 较大 |

## 常见问题

### 不同采样率或声道的音频能合并吗？

可以，内部会统一重采样为 44.1 kHz 立体声再拼接。

### 最多合并多少个文件？

单次最多支持 20 段音频。

### 会上传录音吗？

不会，全程在本地 Web Worker 中完成。

## 相关工具

- [音频格式转换与剪辑](https://xingzuoshe.cn/audio/audio-converter.md): 在浏览器本地转换 MP3、M4A、WAV、OGG、FLAC，支持波形预览、剪辑片段与音量调节。
- [浏览器本地录音机](https://xingzuoshe.cn/audio/voice-recorder.md): 使用麦克风本地实时录音、暂停继续并导出无损 WAV 或 WebM 音频，不上传服务器。
- [视频提取音频](https://xingzuoshe.cn/video/video-to-audio.md): 从视频中本地提取 MP3、M4A 或 WAV 音频，支持 16 kHz 单声道直接转文字。
