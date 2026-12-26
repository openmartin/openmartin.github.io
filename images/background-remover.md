---
title: "移除图片背景"
description: "提取图片主体，导出透明 PNG。"
url: "https://xingzuoshe.cn/images/background-remover/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 移除图片背景

> 提取图片主体，导出透明 PNG。

- **在线使用**: https://xingzuoshe.cn/images/background-remover/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择 JPG、PNG 或 WebP 图片。
2. 点击“移除背景”。浏览器支持 WebGPU 和 float16 时自动使用 GPU，否则使用 CPU。
3. 对照左右预览检查主体边缘，下载透明 PNG。

## 下载与限制

Float16 模型约 98.5 MB，Float32 模型约 191.9 MB。模型通过 ModelScope 下载，网络不可达时无法开始。512 分辨率模型对细发丝和透明材质可能不够准确。

## 运行后端对比

| 运行方式 | 模型体积 | 适用环境与特点 |
| --- | --- | --- |
| WebGPU + Float16（自动优先） | 约 98.5 MB | 支持 WebGPU 和 float16 的现代桌面浏览器，推理更快、下载更小 |
| CPU + Float32（自动回退） | 约 191.9 MB | 不支持 WebGPU 的浏览器或设备，兼容性好但单张处理耗时较长 |

## 常见问题

### 导出透明 PNG 后，图片分辨率会被压缩吗？

不会。虽然 BiRefNet Lite 在 512 分辨率下预测前景蒙版，但最终导出的透明背景 PNG 会保持你上传原图的完整像素尺寸。

### 为什么细发丝、玻璃杯或婚纱等边缘不够完美？

512 输入分辨率模型擅长人像主体、商品图和清晰物体抠图，但对极细发丝、半透明玻璃或与背景颜色相近的边缘可能残留少许误差，重要素材建议在图像软件中微调边缘。

### 支持多大的图片和哪些格式？需要上传到服务器吗？

支持 JPG、PNG 和 WebP 格式，单张最大 50 MB。除首次联网加载模型文件外，图片推理与导出完全在本地浏览器完成，不上传你的图片。

## 相关工具

- [图片裁剪](https://xingzuoshe.cn/images/image-crop-merge.md): 在浏览器本地按自由比例、常见画幅或一寸/二寸证件照尺寸精确裁剪图片，支持旋转镜像与三分线参考。
- [图片滤镜与调色](https://xingzuoshe.cn/images/image-filters.md): 零依赖实时调节亮度、对比度、饱和度、色相、复古、黑白、反色、模糊与圆角，快速导出 PNG/JPG/WebP。
- [图片批量压缩与缩放](https://xingzuoshe.cn/images/image-compressor.md): 批量按质量、最大边长或目标体积压缩 JPG、PNG、WebP、HEIC，并打包下载 ZIP。
