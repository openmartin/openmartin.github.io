---
title: "EXIF 信息提取与查看"
description: "深度提取照片 EXIF、相机镜头曝光参数、GPS 经纬度（十进制度/度分秒）与 IPTC/XMP/ICC 全部元数据，支持检索筛选与 JSON/CSV 导出。"
url: "https://xingzuoshe.cn/images/exif-viewer/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# EXIF 信息提取与查看

> 深度提取照片 EXIF、相机镜头曝光参数、GPS 经纬度（十进制度/度分秒）与 IPTC/XMP/ICC 全部元数据，支持检索筛选与 JSON/CSV 导出。

- **在线使用**: https://xingzuoshe.cn/images/exif-viewer/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖入、选择或 Ctrl+V 粘贴最多 30 张照片，或点击「载入示例照片」立即体验。
2. 查看相机镜头与快门光圈 ISO 概览、GPS 定位坐标与地图链接，并按分组或关键词检索全部元数据。
3. 一键复制单个字段或拍摄参数摘要，或导出单图 JSON/CSV 及多图批量摘要 CSV。

## 下载与限制

支持 JPG、HEIC/HEIF、TIFF、PNG、WebP 与 AVIF，单张上限 50 MB。首次解析按需从 jsDelivr 加载 exifr 组件，照片绝不上传服务器。

## 不同图片格式的元数据支持情况

| 图片格式 | 常见可提取元数据 | 说明 |
| --- | --- | --- |
| JPEG / JPG | EXIF、GPS、IPTC、XMP、ICC、内嵌缩略图 | 手机与相机直出原图信息最完整 |
| HEIC / HEIF | EXIF、GPS、XMP、ICC | iPhone 实况与原图常见格式，本地直接解析 |
| TIFF / PNG / WebP / AVIF | EXIF、IHDR、XMP、ICC | PNG 常见尺寸与色彩块；部分社交平台保存图会剥离 EXIF |

## 常见问题

### 为什么有些图片提取不到相机和 GPS 信息？

微信、微博等社交软件传输或截图保存时通常会自动剥离 EXIF 与 GPS 字段。使用相机或手机直出原图可提取完整的拍摄参数与定位信息。

### 提取 EXIF 会把我的原图上传到服务器吗？

不会。所有元数据解析均通过浏览器本地的 exifr 组件在内存中完成，原图与 GPS 坐标不会离开你的设备。

### EXIF 信息提取与 EXIF 清除工具的区别是什么？

本工具专注于深度查看、检索、复制拍摄参数以及批量导出 JSON/CSV 报表；如果你需要在分享照片前无损删除 GPS 与设备隐私字段，可直接使用「图片隐私擦除（EXIF 清除）」。

## 相关工具

- [图片隐私擦除（EXIF 清除）](https://xingzuoshe.cn/images/image-exif-cleaner.md): 查看照片拍摄设备、时间与 GPS 定位信息，并一键无损清除 EXIF 元数据。
- [图片格式转换](https://xingzuoshe.cn/images/image-format-converter.md): JPG、PNG、WebP、GIF、AVIF、HEIC、HEIF、TIFF 转 JPG / PNG / WebP。
- [图片批量压缩与缩放](https://xingzuoshe.cn/images/image-compressor.md): 批量按质量、最大边长或目标体积压缩 JPG、PNG、WebP、HEIC，并打包下载 ZIP。
