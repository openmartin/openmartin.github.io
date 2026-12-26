---
title: "文字转音频"
description: "选择音色和语速，把中文文字转成普通话 WAV 音频。"
url: "https://xingzuoshe.cn/audio/chinese-text-to-speech/"
lang: "zh-CN"
category: "音频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 文字转音频

> 选择音色和语速，把中文文字转成普通话 WAV 音频。

- **在线使用**: https://xingzuoshe.cn/audio/chinese-text-to-speech/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 输入最多 1000 字，也可以填入示例。
2. 选择普通话音色和语速，生成语音。
3. 试听音频，下载 WAV。

## 下载与限制

Kokoro 模型与所选音色约 340 MB，VITS 约 114 MB，两者均需加载语音运行组件。姓名、生僻字和缩写可能读错。

## 普通话语音模型对比

| 模型 | 体积与采样率 | 可调选项与适用场景 |
| --- | --- | --- |
| Kokoro 82M v1.1 中文 | 模型与所选音色约 340 MB · 24 kHz 单声道 WAV | 支持普通话女声 / 男声及 0.8×、1×、1.2× 三档语速，听感更自然 |
| VITS 中文 | 约 114 MB · 16 kHz 单声道 WAV | 下载更小、内存占用更低，适合网络较慢或轻量设备 |

## 常见问题

### 人名、生僻字、多音字或英文缩写读错了怎么办？

语音模型偶尔会误读多音字或专有名词。你可以先试听结果，把读错的字替换为常见同音字，或通过逗号、句号和顿号微调停顿与语调。

### 为什么单次最多输入 1000 字？长文章怎么配音？

浏览器本地推理受限于标签页内存与计算耗时，限制 1000 字可保证稳定生成不卡死。较长文稿建议按自然段拆分为多段分别生成 WAV 后再拼接。

### 生成的 WAV 音频可以离线保存吗？

可以。试听确认无误后点击下载即可保存标准单声道 WAV 音频文件；输入文本全程在本地处理，不发送到远程语音接口。

## 相关工具

- [音频转文字](https://xingzuoshe.cn/audio/audio-to-text.md): 转录中英文录音，对照原音校对后导出 TXT 或 SRT 字幕。
- [视频提取音频](https://xingzuoshe.cn/video/video-to-audio.md): 从视频中本地提取 MP3、M4A 或 WAV 音频，支持 16 kHz 单声道直接转文字。
- [音频格式转换与剪辑](https://xingzuoshe.cn/audio/audio-converter.md): 在浏览器本地转换 MP3、M4A、WAV、OGG、FLAC，支持波形预览、剪辑片段与音量调节。
