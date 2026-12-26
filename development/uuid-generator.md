---
title: "UUID 与 NanoID 生成器"
description: "零依赖基于浏览器加密随机源批量生成 UUID v4、RFC 9562 时序 UUID v7 与自定义长度 NanoID，支持大写、去连字符与下载。"
url: "https://xingzuoshe.cn/development/uuid-generator/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# UUID 与 NanoID 生成器

> 零依赖基于浏览器加密随机源批量生成 UUID v4、RFC 9562 时序 UUID v7 与自定义长度 NanoID，支持大写、去连字符与下载。

- **在线使用**: https://xingzuoshe.cn/development/uuid-generator/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择 UUID v4、UUID v7 (RFC 9562) 或 NanoID（可自定义 8–36 位长度）。
2. 设置生成数量（1–50 个），按需勾选「大写」或「去除连字符」。
3. 点击单条复制、复制全部或下载 .txt 文件。

## 下载与限制

零外部依赖，基于 crypto.getRandomValues 本地生成，UUID v7 严格遵循 RFC 9562 时间排序规范。

## UUID v4 / UUID v7 / NanoID 对比

| 格式 | 特点 | 推荐场景 |
| --- | --- | --- |
| UUID v4 | 122 位纯随机（36 字符） | 通用唯一标识、分布式 ID |
| UUID v7 (RFC 9562) | 前 48 位毫秒时间戳 + 随机位 | 数据库主键（按时间有序、索引更友好） |
| NanoID | 默认 21 位 URL 安全字符 | 短链接、前端 key 与紧凑 ID |

## 常见问题

### UUID v7 相比 v4 有什么优势？

UUID v7 前缀嵌入毫秒时间戳，写入 MySQL/PostgreSQL B-Tree 索引时可大幅减少页分裂。

### 生成的 ID 随机性可靠吗？

可靠，完全使用浏览器密码学安全随机源 crypto.getRandomValues 生成。

### 可以去掉连字符或导出文本吗？

可以，勾选「去除连字符」「大写」或点击「下载 .txt」即可批量导出。

## 相关工具

- [强密码生成器](https://xingzuoshe.cn/development/password-uuid.md): 零依赖基于浏览器加密随机源批量生成高熵强密码，自定义长度、字符集与排除易混字符，实时评估熵值与强度。
- [Base64 编解码与文件 Data URI](https://xingzuoshe.cn/development/encode-hash.md): 零依赖在浏览器本地实时进行 UTF-8 文本 Base64 / URL-Safe 编码与解码，并支持拖拽任意文件一键生成 Data URI。
- [SHA / 文件哈希校验器](https://xingzuoshe.cn/development/hash-generator.md): 零依赖基于 Web Crypto API 同时计算文本或本地文件的 SHA-256、SHA-512、SHA-384、SHA-1 摘要，并自动比对期望校验值。
