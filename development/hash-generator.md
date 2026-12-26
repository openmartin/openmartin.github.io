---
title: "SHA / 文件哈希校验器"
description: "零依赖基于 Web Crypto API 同时计算文本或本地文件的 SHA-256、SHA-512、SHA-384、SHA-1 摘要，并自动比对期望校验值。"
url: "https://xingzuoshe.cn/development/hash-generator/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# SHA / 文件哈希校验器

> 零依赖基于 Web Crypto API 同时计算文本或本地文件的 SHA-256、SHA-512、SHA-384、SHA-1 摘要，并自动比对期望校验值。

- **在线使用**: https://xingzuoshe.cn/development/hash-generator/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 输入文本或拖拽/选择任意本地文件，实时同步生成 4 种 SHA 哈希值。
2. 按需勾选「大写」切换十六进制大小写，点击对应按钮复制任意摘要。
3. 在底部填入官方发布的期望哈希值，自动高亮标出校验是否一致。

## 下载与限制

零外部依赖，使用浏览器原生 crypto.subtle.digest 本地计算，文件绝不上传服务器。

## 四种 SHA 哈希算法对比

| 算法 | 长度 | 推荐用途 |
| --- | --- | --- |
| SHA-256 | 64 位十六进制 | 软件安装包校验、数字签名主流标准 |
| SHA-512 / SHA-384 | 128 / 96 位 | 高安全强度完整性校验 |
| SHA-1 | 40 位 | 兼容旧系统/Git 校验（不建议用于密码安全） |

## 常见问题

### 计算大文件哈希会上传文件吗？

不会，直接使用浏览器原生 Web Crypto API 在本地读取并同时计算 4 种摘要。

### 如何验证下载的安装包是否被篡改？

拖入文件后在底部「比对期望值」粘贴官方 SHA-256，匹配行会自动变绿提示。

### 支持大写十六进制输出吗？

支持，勾选顶部「大写」即可实时切换所有摘要大小写。

## 相关工具

- [Base64 编解码与文件 Data URI](https://xingzuoshe.cn/development/encode-hash.md): 零依赖在浏览器本地实时进行 UTF-8 文本 Base64 / URL-Safe 编码与解码，并支持拖拽任意文件一键生成 Data URI。
- [强密码生成器](https://xingzuoshe.cn/development/password-uuid.md): 零依赖基于浏览器加密随机源批量生成高熵强密码，自定义长度、字符集与排除易混字符，实时评估熵值与强度。
- [JWT 令牌解析器](https://xingzuoshe.cn/development/jwt-decoder.md): 零依赖在浏览器本地解码 JSON Web Token（JWT），三段彩色高亮展示 Header、Payload、签名与过期状态，令牌绝不上传。
