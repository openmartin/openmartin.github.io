---
title: "Base64 编解码与文件 Data URI"
description: "零依赖在浏览器本地实时进行 UTF-8 文本 Base64 / URL-Safe 编码与解码，并支持拖拽任意文件一键生成 Data URI。"
url: "https://xingzuoshe.cn/development/encode-hash/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Base64 编解码与文件 Data URI

> 零依赖在浏览器本地实时进行 UTF-8 文本 Base64 / URL-Safe 编码与解码，并支持拖拽任意文件一键生成 Data URI。

- **在线使用**: https://xingzuoshe.cn/development/encode-hash/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择「编码」或「解码」，按需勾选 URL-Safe (- / _) 模式，输入文本实时查看转换结果。
2. 点击「互换」可快速将输出结果回填反向验证。
3. 拖入或选择不超过 10 MB 的本地文件，一键生成完整 Data URI 并复制。

## 下载与限制

零外部依赖，完全在浏览器内存计算；解码支持自动剔除 data:...;base64, 前缀。

## 功能安全特性

| 模块 | 实现 | 隐私说明 |
| --- | --- | --- |
| Base64 | UTF-8 安全编解码 & Data URI | 支持中文与 Emoji 无乱码 |
| URL | encodeURIComponent + 参数拆解 | 方便排查查询参数 |
| JWT | 本地解析 Header / Payload / 过期 | 不校验签名，绝不上传生产 Token |
| SHA Hash | 原生 Web Crypto API | 支持大文件本地校验 |

## 常见问题

### 如何在线进行 Base64 编码和解码？

选择「编码」或「解码」，粘贴 UTF-8 文本或 Base64 字符串即可实时转换，并支持 URL-Safe（- / _）模式；解码时会自动去除 data:...;base64, 前缀。

### 可以把本地图片或文件转成 Base64 Data URI 吗？

可以。拖入或选择不超过 10 MB 的任意本地文件，即可在浏览器本地一键生成可直接粘贴使用的完整 Data URI。

### 输入的文本或文件会上传到服务器吗？

不会。零外部依赖，所有 UTF-8 Base64 编解码与文件转换都在本地浏览器内存中完成。

## 相关工具

- [URL 编解码与参数解析器](https://xingzuoshe.cn/development/url-encoder.md): 零依赖在浏览器本地实时进行 URL 百分号编码与解码，自动拆解展示 Query 查询参数键值表，支持一键互换与复制。
- [JWT 令牌解析器](https://xingzuoshe.cn/development/jwt-decoder.md): 零依赖在浏览器本地解码 JSON Web Token（JWT），三段彩色高亮展示 Header、Payload、签名与过期状态，令牌绝不上传。
- [SHA / 文件哈希校验器](https://xingzuoshe.cn/development/hash-generator.md): 零依赖基于 Web Crypto API 同时计算文本或本地文件的 SHA-256、SHA-512、SHA-384、SHA-1 摘要，并自动比对期望校验值。
