---
title: "URL 编解码与参数解析器"
description: "零依赖在浏览器本地实时进行 URL 百分号编码与解码，自动拆解展示 Query 查询参数键值表，支持一键互换与复制。"
url: "https://xingzuoshe.cn/development/url-encoder/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# URL 编解码与参数解析器

> 零依赖在浏览器本地实时进行 URL 百分号编码与解码，自动拆解展示 Query 查询参数键值表，支持一键互换与复制。

- **在线使用**: https://xingzuoshe.cn/development/url-encoder/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择「编码」或「解码」，输入完整 URL 或查询字符串（或点击「填入示例」）。
2. 实时查看编解码输出，并在下方表格逐项核对自动拆解的 Query 键值对。
3. 点击「互换」快速反向验证，或点击「复制」获取结果。

## 下载与限制

零外部依赖，完全在浏览器本地运行。解码自动将 + 号还原为空格并校验百分号序列。

## URL 编码常见字符对照

| 原字符 | 编码结果 | 说明 |
| --- | --- | --- |
| 空格 | %20 / + | 查询参数中常编码为 + 或 %20 |
| 中文 UTF-8 | %E6%98%9F... | 每个 UTF-8 字节转为 %XX |
| & / = / ? | %26 / %3D / %3F | 避免破坏查询参数分隔结构 |

## 常见问题

### 会自动解析 Query 参数吗？

会的，输入含 ?a=1&b=2 的 URL 或查询串时下方会自动列出所有键值对。

### 解码时 + 号会变成空格吗？

会的，兼容表单 application/x-www-form-urlencoded 规范。

### 含敏感参数的链接会上传吗？

不会，完全在浏览器内存执行。

## 相关工具

- [Base64 编解码与文件 Data URI](https://xingzuoshe.cn/development/encode-hash.md): 零依赖在浏览器本地实时进行 UTF-8 文本 Base64 / URL-Safe 编码与解码，并支持拖拽任意文件一键生成 Data URI。
- [cURL 转代码](https://xingzuoshe.cn/development/curl-converter.md): 零依赖解析 cURL 命令，一键生成 JavaScript fetch、Python requests、Go net/http 与 Java HttpClient 代码。
- [JWT 令牌解析器](https://xingzuoshe.cn/development/jwt-decoder.md): 零依赖在浏览器本地解码 JSON Web Token（JWT），三段彩色高亮展示 Header、Payload、签名与过期状态，令牌绝不上传。
