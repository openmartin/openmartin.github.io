---
title: "视频压缩与片段裁剪"
description: "裁剪短视频时间段并按分辨率与 CRF 画质档位在本地压缩为 H.264 MP4。"
url: "https://xingzuoshe.cn/video/video-compressor/"
lang: "zh-CN"
category: "视频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 视频压缩与片段裁剪

> 裁剪短视频时间段并按分辨率与 CRF 画质档位在本地压缩为 H.264 MP4。

- **在线使用**: https://xingzuoshe.cn/video/video-compressor/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择最多 200 MB 的视频文件。
2. 设置目标宽度、画质档位、可选起止剪辑时间及是否静音。
3. 点击「开始压缩」，预览结果与压缩率后下载 MP4。

## 下载与限制

浏览器单线程 FFmpeg 转码速度较慢，建议用于短视频。首次运行加载约 32 MB 组件（与其他音视频工具共用缓存）。

## 画质档位对比

| 档位 | CRF 参数 | 特点 |
| --- | --- | --- |
| 清晰 | CRF 23 | 接近原画，适度减小体积 |
| 均衡推荐 | CRF 28 | 明显缩小体积，观感清晰 |
| 极小体积 | CRF 32 | 适合邮件与聊天快速发送 |

## 常见问题

### 怎样把视频压缩到 20 MB 以内方便微信或 Discord 发送？

适当降低最大宽度（如 720p 或 480p）、提高 CRF 压缩档位，必要时裁剪冗余片段或勾选静音，再导出 H.264 MP4 即可大幅瘦身。

### 为什么浏览器本地压缩视频比桌面软件慢一些？

为确保视频不上传服务器，工具在浏览器沙箱内以单线程 WebAssembly 运行 FFmpeg，更适合短视频快速压缩与裁剪。

### 压缩后导出的视频是什么格式？

统一输出兼容性最好的 H.264 MP4 格式，手机、网页和常见聊天工具均可流畅播放。

## 相关工具

- [HEVC 转 MP4](https://xingzuoshe.cn/video/hevc-to-mp4.md): 将 H.265 视频转为 H.264 MP4。
- [视频旋转、镜像与变速](https://xingzuoshe.cn/video/video-transform.md): 纠正手机拍反视频（90°/180°/270°）、水平/垂直翻转及 0.5×–2× 变速导出 MP4。
- [视频转 GIF 动图](https://xingzuoshe.cn/video/video-to-gif.md): 截取视频片段并用 FFmpeg 两步调色板生成高清低体积 GIF，支持帧率与宽度调节。
