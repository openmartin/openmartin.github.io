---
title: "视频转 GIF 动图"
description: "截取视频片段并用 FFmpeg 两步调色板生成高清低体积 GIF，支持帧率与宽度调节。"
url: "https://xingzuoshe.cn/video/video-to-gif/"
lang: "zh-CN"
category: "视频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 视频转 GIF 动图

> 截取视频片段并用 FFmpeg 两步调色板生成高清低体积 GIF，支持帧率与宽度调节。

- **在线使用**: https://xingzuoshe.cn/video/video-to-gif/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖入或选择最多 200 MB 的视频文件并在播放器中预览。
2. 设置起点与时长（可直接读取当前播放时间），选择帧率与输出宽度。
3. 点击「生成 GIF」，预览满意后下载 .gif 文件。

## 下载与限制

首次加载约 32 MB FFmpeg 组件（共用缓存）。建议截取 3–15 秒片段；过长片段会导致 GIF 体积较大且处理较慢。

## GIF 清晰度与体积建议

| 参数 | 建议值 | 影响 |
| --- | --- | --- |
| 片段时长 | 3–15 秒 | 越长体积越大 |
| 帧率 FPS | 10–15 fps | 兼顾流畅度与文件大小 |
| 宽度 | 480–640 px | 适合文档、聊天与 README |

## 常见问题

### 怎样把 MP4 视频转成清晰又体积小的 GIF？

导入不超过 200 MB 的视频，设定起点和截取时长，调整帧率与输出宽度后点击「生成 GIF」；工具使用 FFmpeg 两步调色板算法兼顾画质与体积。

### 视频转 GIF 建议截取多长片段？

建议截取 3–15 秒的精华片段，既能保持流畅清晰，又能控制 GIF 文件大小和浏览器本地编码耗时。

### 转换时视频会上传到服务器吗？

不会。全程在本地浏览器通过 FFmpeg WASM（首次加载约 32 MB 缓存）完成转换。

## 相关工具

- [GIF 动图编辑与拆帧](https://xingzuoshe.cn/images/gif-editor.md): 在浏览器本地对 GIF 变速、倒放、缩放调帧率，或一键拆解为 PNG 序列帧 ZIP 包。
- [视频逐帧截封面与故事板](https://xingzuoshe.cn/video/video-frame-capture.md): 无需下载 FFmpeg，精准截取原分辨率无黑边封面或生成多帧故事板并打包 ZIP。
- [视频压缩与片段裁剪](https://xingzuoshe.cn/video/video-compressor.md): 裁剪短视频时间段并按分辨率与 CRF 画质档位在本地压缩为 H.264 MP4。
