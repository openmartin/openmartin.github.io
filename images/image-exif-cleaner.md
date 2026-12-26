---
title: "图片隐私擦除（EXIF 清除）"
description: "查看照片拍摄设备、时间与 GPS 定位信息，并一键无损清除 EXIF 元数据。"
url: "https://xingzuoshe.cn/images/image-exif-cleaner/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 图片隐私擦除（EXIF 清除）

> 查看照片拍摄设备、时间与 GPS 定位信息，并一键无损清除 EXIF 元数据。

- **在线使用**: https://xingzuoshe.cn/images/image-exif-cleaner/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖入或选择最多 30 张照片，查看检测到的 EXIF 与 GPS 定位信息。
2. 点击「一键清除元数据」批量清理隐私字段。
3. 下载干净图片，或一键打包全部结果 ZIP。

## 下载与限制

JPEG 采用段级无损剔除 APP/COM 元数据，不重编码画质；其他格式通过 Canvas 导出。首次解析元数据按需加载 exifr 组件。

## JPEG 与其他格式清理方式

| 格式 | 清理方式 | 画质影响 |
| --- | --- | --- |
| JPEG / JPG | 字节级剔除 APP1–13/APP15/COM 段 | 完全无损（不重编码） |
| PNG / WebP / HEIC | Canvas 重绘导出干净图像 | 重新编码，保留像素 |

## 常见问题

### 为什么发照片前要清除 EXIF？

手机直出照片通常记录了拍摄时的精确 GPS 经纬度、机型与时间，在社交或二手平台分享原图可能暴露家庭住址。

### 无损清除会影响照片清晰度吗？

对 JPEG 图片采用段级剔除，只移除元数据而不重新压缩画面，分辨率与像素画质完全不变。

### 清理后会显示什么信息？

带有 GPS 的照片会先显示红色提醒徽章；清除后变为绿色「已无损清除」并显示移除字节数。

## 相关工具

- [EXIF 信息提取与查看](https://xingzuoshe.cn/images/exif-viewer.md): 深度提取照片 EXIF、相机镜头曝光参数、GPS 经纬度（十进制度/度分秒）与 IPTC/XMP/ICC 全部元数据，支持检索筛选与 JSON/CSV 导出。
- [图片打码与隐私模糊](https://xingzuoshe.cn/images/image-mosaic.md): 在浏览器本地拖拽框选对图片敏感信息打马赛克、高斯模糊或纯色遮挡，支持撤销、原图对比与无损导出。
- [图片批量压缩与缩放](https://xingzuoshe.cn/images/image-compressor.md): 批量按质量、最大边长或目标体积压缩 JPG、PNG、WebP、HEIC，并打包下载 ZIP。
