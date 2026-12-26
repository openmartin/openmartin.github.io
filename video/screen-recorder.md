---
title: "浏览器本地录屏"
description: "无需安装软件，直接在浏览器录制屏幕/窗口/标签页并保存 WebM 或按需转为 MP4。"
url: "https://xingzuoshe.cn/video/screen-recorder/"
lang: "zh-CN"
category: "视频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 浏览器本地录屏

> 无需安装软件，直接在浏览器录制屏幕/窗口/标签页并保存 WebM 或按需转为 MP4。

- **在线使用**: https://xingzuoshe.cn/video/screen-recorder/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 勾选是否录制系统声音或混入麦克风，点击「开始录屏」并选择共享窗口。
2. 录制中支持暂停/继续，点击「停止录屏」或停止共享即可结束。
3. 试听回放并下载 WebM，或按需点击「转为 MP4」。

## 下载与限制

仅桌面版现代浏览器支持屏幕录制。WebM 下载零依赖秒存；转为 MP4 时按需加载约 32 MB FFmpeg 组件。

## 录屏模式与格式

| 选项 | 说明 | 兼容性 |
| --- | --- | --- |
| WebM 原生下载 | 零下载秒存，无水印 | 桌面版 Chrome / Edge / Firefox |
| 转为 MP4 | 按需调用本地 FFmpeg 转换 | 适合发到微信或剪辑软件 |

## 常见问题

### 为什么手机上不能用？

目前移动浏览器普遍不开放 getDisplayMedia 屏幕捕获接口，请在电脑端使用。

### 如何同时录下自己的讲解和网页声音？

同时勾选「录制系统/标签页声音」与「混入麦克风声音」，并在浏览器弹窗中选择共享标签页音频。

### 录屏数据会经过服务器吗？

完全不会，画面和声音全程在浏览器内存录制并生成本地文件。

## 相关工具

- [视频压缩与片段裁剪](https://xingzuoshe.cn/video/video-compressor.md): 裁剪短视频时间段并按分辨率与 CRF 画质档位在本地压缩为 H.264 MP4。
- [视频转 GIF 动图](https://xingzuoshe.cn/video/video-to-gif.md): 截取视频片段并用 FFmpeg 两步调色板生成高清低体积 GIF，支持帧率与宽度调节。
- [麦克风与摄像头检测](https://xingzuoshe.cn/audio/mic-camera-test.md): 零依赖实时检测麦克风收音电平、摄像头画面分辨率与抓拍 PNG，以及扬声器 440 Hz 测试音。
