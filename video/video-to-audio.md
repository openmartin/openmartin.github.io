---
title: "视频提取音频"
description: "从视频中本地提取 MP3、M4A 或 WAV 音频，支持 16 kHz 单声道直接转文字。"
url: "https://xingzuoshe.cn/video/video-to-audio/"
lang: "zh-CN"
category: "视频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 视频提取音频

> 从视频中本地提取 MP3、M4A 或 WAV 音频，支持 16 kHz 单声道直接转文字。

- **在线使用**: https://xingzuoshe.cn/video/video-to-audio/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖入或选择最多 200 MB 的 MP4、MOV、MKV、WebM 或 HEVC 视频。
2. 选择输出音频格式（MP3、M4A、WAV 或 16 kHz 单声道 WAV）。
3. 点击「开始提取」，试听结果后下载音频，或继续使用音频转文字。

## 下载与限制

首次下载约 32 MB 的 FFmpeg 引擎（与 HEVC 转 MP4 共用缓存），无 AI 模型。仅提取第一路音轨；无音轨视频无法导出。

## 输出音频格式对比

| 格式 | 编码与规格 | 推荐场景 |
| --- | --- | --- |
| MP3 | libmp3lame · 192 kbps 立体声 | 通用播放、手机传输、播客与日常分享 |
| M4A | AAC · 192 kbps（faststart） | 体积紧凑清晰，Apple 设备与网页播放友好 |
| WAV（标准） | PCM 16-bit · 44.1 kHz 立体声无损 | 剪辑软件二次处理、高质量归档 |
| WAV（16 kHz 单声道） | PCM 16-bit · 16 kHz 单声道 | 直接导入本站「音频转文字」，免下载额外解码组件 |

## 常见问题

### 为什么提取音频比 HEVC 转 MP4 快很多？

提取音频时使用 -vn 跳过耗时的视频画面重编码，只对第一路音轨进行解封装或音频编码，因此处理速度远高于视频转码。

### 想把视频里的对话转成字幕怎么操作？

先选择「WAV · 16 kHz 单声道（推荐转文字）」提取音频并下载，再点击结果卡片里的链接打开「音频转文字」导入该 WAV，可直接省去 32 MB 音频解码组件下载。

### 如果视频没有声音或包含多条音轨怎么办？

工具默认提取第一路音轨（0:a:0）；如果视频本身不含音轨，会明确提示无法导出。

## 相关工具

- [音频转文字](https://xingzuoshe.cn/audio/audio-to-text.md): 转录中英文录音，对照原音校对后导出 TXT 或 SRT 字幕。
- [音频格式转换与剪辑](https://xingzuoshe.cn/audio/audio-converter.md): 在浏览器本地转换 MP3、M4A、WAV、OGG、FLAC，支持波形预览、剪辑片段与音量调节。
- [HEVC 转 MP4](https://xingzuoshe.cn/video/hevc-to-mp4.md): 将 H.265 视频转为 H.264 MP4。
