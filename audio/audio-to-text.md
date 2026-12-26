---
title: "音频转文字"
description: "转录中英文录音，对照原音校对后导出 TXT 或 SRT 字幕。"
url: "https://xingzuoshe.cn/audio/audio-to-text/"
lang: "zh-CN"
category: "音频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 音频转文字

> 转录中英文录音，对照原音校对后导出 TXT 或 SRT 字幕。

- **在线使用**: https://xingzuoshe.cn/audio/audio-to-text/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择或拖入音频文件，最多 100 MB、30 分钟。
2. 选择录音语言和识别模型，开始转录。
3. 点击时间试听原音，校对各段文字后复制或下载。

## 下载与限制

Whisper base 约 80 MB，Whisper small 约 252 MB。噪声、方言和静音可能导致误识别，模型无法区分说话人。

## Whisper 模型与导出格式对比

| 选项 | 体积 / 特点 | 推荐场景 |
| --- | --- | --- |
| 标准 · Whisper base | 模型约 80 MB，下载与转录速度快 | 发音清晰、背景干净的会议、笔记或单人录音 |
| 高精度 · Whisper small | 模型约 252 MB，中英文准确率更高 | 语速较快、专业词汇较多或带轻微环境音的录音 |
| 纯文本 (TXT) | 按段落整理好的校对文字 | 会议纪要、采访文稿、播客笔记整理 |
| 字幕文件 (SRT) | 含完整起止时间轴的 SubRip 字幕 | 直接导入剪映、Premiere、DaVinci Resolve 或 YouTube |

## 常见问题

### 为什么转录 MP3 或 M4A 时下载体积比 WAV 大一些？

16 kHz 单声道 PCM WAV 音频可直接由 ~23 MB 的语音运行组件读取；MP3、M4A、OGG 或其他采样率文件会额外按需加载约 32 MB 的浏览器解码组件，之后浏览器会缓存以便复用。

### 能否自动区分不同说话人（如“说话人 A / B”）？

目前不支持说话人分离（Diarization），多人同时发言、重口音方言或明显背景噪声也容易引起误识别。你可以点击每段时间戳回听原音并直接在页面校对修改。

### 最长支持多长的录音文件？

单次支持最大 100 MB、最长 30 分钟的 WAV、MP3、M4A 或 OGG 音频。超长会议录音建议先分段后再逐段转录。

## 相关工具

- [视频提取音频](https://xingzuoshe.cn/video/video-to-audio.md): 从视频中本地提取 MP3、M4A 或 WAV 音频，支持 16 kHz 单声道直接转文字。
- [文字转音频](https://xingzuoshe.cn/audio/chinese-text-to-speech.md): 选择音色和语速，把中文文字转成普通话 WAV 音频。
- [字幕格式转换与调轴](https://xingzuoshe.cn/video/subtitle-converter.md): 零依赖转换 SRT / WebVTT / 纯文本，支持时间轴偏移与双语字幕合并。
