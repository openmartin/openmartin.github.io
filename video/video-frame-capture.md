---
title: "视频逐帧截封面与故事板"
description: "无需下载 FFmpeg，精准截取原分辨率无黑边封面或生成多帧故事板并打包 ZIP。"
url: "https://xingzuoshe.cn/video/video-frame-capture/"
lang: "zh-CN"
category: "视频工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 视频逐帧截封面与故事板

> 无需下载 FFmpeg，精准截取原分辨率无黑边封面或生成多帧故事板并打包 ZIP。

- **在线使用**: https://xingzuoshe.cn/video/video-frame-capture/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择本地视频文件并定位到目标画面（支持 ±0.1s 微调）。
2. 点击「截取当前帧」保存原分辨率封面，或输入帧数点击「生成故事板」。
3. 逐张下载或一键打包下载全部 ZIP。

## 下载与限制

依赖浏览器原生视频解码能力；多图 ZIP 打包时按需加载 fflate 组件。

## 截帧功能特点

| 模式 | 依赖 | 输出 |
| --- | --- | --- |
| 单帧封面 | 零 FFmpeg | 原分辨率 PNG/JPG/WebP |
| 故事板 | 零 FFmpeg | 2–24 帧网格 PNG |
| 批量打包 | 按需加载 fflate | ZIP 压缩包 |

## 常见问题

### 能精确到 0.1 秒吗？

可以，使用 -0.1s / +0.1s 按钮逐帧微调。

### 会给视频截图加黑边吗？

不会，按视频原生宽高截取。

### 为什么不需要下载 FFmpeg？

直接利用浏览器原生 video 元素与 Canvas 绘图。

## 相关工具

- [视频转 GIF 动图](https://xingzuoshe.cn/video/video-to-gif.md): 截取视频片段并用 FFmpeg 两步调色板生成高清低体积 GIF，支持帧率与宽度调节。
- [图片裁剪](https://xingzuoshe.cn/images/image-crop-merge.md): 在浏览器本地按自由比例、常见画幅或一寸/二寸证件照尺寸精确裁剪图片，支持旋转镜像与三分线参考。
- [截图套壳与样机生成](https://xingzuoshe.cn/images/device-mockup.md): 零依赖浏览器本地样机工作台：提供 12 款精细设备与窗口外壳、2.5D 立体倾角、魔法自动取色与 Mesh 流体背景、CleanShot 内边距补边、营销标题与 1×/2×/3× 高清导出。
