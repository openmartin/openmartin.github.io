---
title: "图片格式转换"
description: "JPG、PNG、WebP、GIF、AVIF、HEIC、HEIF、TIFF 转 JPG / PNG / WebP。"
url: "https://xingzuoshe.cn/images/image-format-converter/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 图片格式转换

> JPG、PNG、WebP、GIF、AVIF、HEIC、HEIF、TIFF 转 JPG / PNG / WebP。

- **在线使用**: https://xingzuoshe.cn/images/image-format-converter/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择最多 50 MB 的图片。
2. 选择输出格式与质量。
3. 查看预览并下载。

## 下载与限制

动画仅导出首帧，TIFF 仅导出第一页。JPG 用白色填充透明区域。输出不保留拍摄元数据；图片不超过 4000 万像素。

## 输入与输出格式行为对比

| 格式 | 支持方向 | 透明通道 / 多帧 / 元数据说明 |
| --- | --- | --- |
| JPG / JPEG | 输入 & 输出 | 不支持透明通道，透明区域自动填充为白色；可调 80% / 90% / 100% 质量 |
| PNG | 输入 & 输出 | 无损压缩并完整保留透明通道，适合图标、截图与透明素材 |
| WebP | 输入 & 输出 | 兼顾透明通道与更小体积，适合网页发布；动画 WebP 仅导出首帧 |
| HEIC / HEIF / AVIF / TIFF / GIF | 输入转出 | HEIC/HEIF 按需加载解码器；GIF/动图仅导出首帧，TIFF 仅导出第一页 |

## 常见问题

### iPhone 拍的 HEIC / HEIF 照片怎么转成 JPG？

直接选择或拖入 .heic / .heif 照片，将输出格式设为「JPG · 白色背景」并点击转换即可。首次处理 HEIC 时会按需加载解码组件，无需下载体积庞大的 AI 模型。

### 为什么透明背景的 PNG 转成 JPG 后背景变成了白色？

JPG 格式本身不支持 Alpha 透明通道，因此工具会自动用纯白色填充透明区域。若需保留透明背景，请将输出格式选为 PNG 或 WebP。

### 转换后的图片会保留拍摄时间、GPS 定位等 EXIF 信息吗？

不会。工具会自动校正照片旋转方向，但导出时不保留 EXIF 等拍摄元数据，有利于保护照片隐私；同时单张输入限制为 50 MB 且不超过 4000 万像素。

## 相关工具

- [图片批量压缩与缩放](https://xingzuoshe.cn/images/image-compressor.md): 批量按质量、最大边长或目标体积压缩 JPG、PNG、WebP、HEIC，并打包下载 ZIP。
- [图片隐私擦除（EXIF 清除）](https://xingzuoshe.cn/images/image-exif-cleaner.md): 查看照片拍摄设备、时间与 GPS 定位信息，并一键无损清除 EXIF 元数据。
- [SVG 压缩与优化](https://xingzuoshe.cn/images/svg-optimizer.md): 在浏览器本地清理压缩 SVG 源码、移除冗余注释与脚本属性、调节坐标小数精度并实时预览体积缩减。
