---
title: "二维码扫码识别"
description: "在浏览器本地上传图片、粘贴截图或开启摄像头实时扫描识别二维码内容，支持一键复制与打开链接。"
url: "https://xingzuoshe.cn/images/qr-scanner/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 二维码扫码识别

> 在浏览器本地上传图片、粘贴截图或开启摄像头实时扫描识别二维码内容，支持一键复制与打开链接。

- **在线使用**: https://xingzuoshe.cn/images/qr-scanner/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖入包含二维码的图片、按 Ctrl+V 粘贴截图，或点击「开启摄像头扫描」。
2. 浏览器自动在本地解析二维码内容并展示在结果框中。
3. 一键复制识别文本，若内容为网址可直接点击「打开链接」。

## 下载与限制

所有图片与画面仅在本地解码，绝不上传服务器。摄像头扫描需授予权限且仅在 HTTPS 或 localhost 环境可用。

## 两种本地二维码识别方式对比

| 方式 | 操作流程 | 适用场景 |
| --- | --- | --- |
| 上传图片 / 粘贴截图 | 拖入文件或 Ctrl+V | 电脑端识别微信/网页二维码 |
| 摄像头实时扫描 | 授权摄像头对准二维码 | 手机或笔记本现场扫码 |

## 常见问题

### 支持直接粘贴截图识别吗？

支持，截图后在页面直接按 Ctrl+V / Cmd+V 即可立即识别。

### 扫码结果或图片会上传吗？

不会，优先调用浏览器原生 BarcodeDetector，不支持时在本地用 jsQR 解码。

### 为什么摄像头按钮无法启动？

摄像头接口需要 HTTPS 或 localhost 环境，并需在浏览器弹窗中允许摄像头权限。

## 相关工具

- [二维码生成器](https://xingzuoshe.cn/images/qr-code.md): 在浏览器本地实时生成文本、网址、Wi-Fi、邮件与联系人名片二维码，支持自定义配色、中心 Logo 与 PNG/SVG 导出。
- [条形码生成器](https://xingzuoshe.cn/images/barcode-generator.md): 批量生成 Code128、EAN-13、UPC-A、Code39、ITF-14 等条形码，支持单条 SVG/PNG 与批量 ZIP 下载。
- [图片中文字识别](https://xingzuoshe.cn/images/image-to-text.md): PP-OCRv6 small 识别中文、英文和数字。
