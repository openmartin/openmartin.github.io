---
title: "音频格式转换与剪辑"
description: "在浏览器本地转换 MP3、M4A、WAV、OGG、FLAC，支持波形预览、剪辑片段与音量调节。"
url: "https://xingzuoshe.cn/audio/audio-converter/"
lang: "zh-CN"
category: "音频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 音频格式转换与剪辑

> 在浏览器本地转换 MP3、M4A、WAV、OGG、FLAC，支持波形预览、剪辑片段与音量调节。

- **在线使用**: https://xingzuoshe.cn/audio/audio-converter/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖入或选择最多 100 MB 的音频文件。
2. 选择输出格式、可选起止剪辑秒数与音量增益。
3. 点击「开始转换」，试听结果后下载音频。

## 下载与限制

首次使用按需下载约 32 MB 的 FFmpeg 组件（与其他音视频工具共用缓存）。部分浏览器对 FLAC/OGG 编码器支持取决于核心构建。

## 常用输出格式对比

| 格式 | 编码特征 | 推荐场景 |
| --- | --- | --- |
| MP3 192k | 高兼容有损压缩 | 音乐、播客与跨设备分享 |
| M4A 192k | AAC 同码率音质更好 | 苹果生态与轻量归档 |
| WAV 16k 单声道 | 专为语音识别优化 | 直接导入本站「音频转文字」 |
| FLAC / OGG | 无损 / 开源格式 | 取决于当前 FFmpeg 构建支持 |

## 常见问题

### 为什么 WAV 文件比 MP3 大很多？

WAV 存储未压缩的 PCM 采样数据，而 MP3 做了有损压缩；如需转写文字选 16 kHz 单声道 WAV 可大幅减小体积。

### 可以剪掉录音开头和结尾的静音吗？

可以，填写开始时间与结束时间（秒）后点击转换即可只导出选中片段。

### 是否会上传我的会议录音？

不会，FFmpeg 在浏览器本地执行，原始与输出音频都不离开设备。

## 相关工具

- [多轨音频合并拼接](https://xingzuoshe.cn/audio/audio-merge.md): 基于本地 FFmpeg WASM 将多段 MP3、M4A、WAV、OGG 或 FLAC 按顺序无缝拼接并可调节音量。
- [视频提取音频](https://xingzuoshe.cn/video/video-to-audio.md): 从视频中本地提取 MP3、M4A 或 WAV 音频，支持 16 kHz 单声道直接转文字。
- [浏览器本地录音机](https://xingzuoshe.cn/audio/voice-recorder.md): 使用麦克风本地实时录音、暂停继续并导出无损 WAV 或 WebM 音频，不上传服务器。
