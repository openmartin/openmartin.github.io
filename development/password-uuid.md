---
title: "强密码生成器"
description: "零依赖基于浏览器加密随机源批量生成高熵强密码，自定义长度、字符集与排除易混字符，实时评估熵值与强度。"
url: "https://xingzuoshe.cn/development/password-uuid/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 强密码生成器

> 零依赖基于浏览器加密随机源批量生成高熵强密码，自定义长度、字符集与排除易混字符，实时评估熵值与强度。

- **在线使用**: https://xingzuoshe.cn/development/password-uuid/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖动滑块设置密码长度（8–64 位），勾选大写、小写、数字、符号与排除易混字符 (0O1lI)。
2. 查看实时熵值（bits）与强度进度条评估，调整生成数量。
3. 点击单条「复制」或「复制全部」一键使用。

## 下载与限制

零外部依赖，基于浏览器原生 crypto.getRandomValues 生成，不保存任何历史密码。

## 生成器规格对比

| 类型 | 特征 | 适用场景 |
| --- | --- | --- |
| 强密码 | Web Crypto 真随机 + 熵值评估 | 账户密码与 API 密钥 |
| UUID v4 | 122 位随机唯一标识 | 通用分布式主键 |
| UUID v7 | RFC 9562 时间序递增 | 数据库索引友好主键 |
| NanoID | URL 安全短随机串 | 短链接与前端临时 ID |

## 常见问题

### 为什么推荐排除易混字符？

去除 0/O/1/l/I 后，人工抄写或口头传达密码时不易看错。

### UUID v7 和 v4 有什么区别？

v7 高 48 位携带毫秒时间戳，生成的值大致按时间递增，更适合数据库 B-Tree 索引。

### 生成的密码会被记录吗？

绝对不会，零网络请求、无本地持久存储。

## 相关工具

- [UUID 与 NanoID 生成器](https://xingzuoshe.cn/development/uuid-generator.md): 零依赖基于浏览器加密随机源批量生成 UUID v4、RFC 9562 时序 UUID v7 与自定义长度 NanoID，支持大写、去连字符与下载。
- [SHA / 文件哈希校验器](https://xingzuoshe.cn/development/hash-generator.md): 零依赖基于 Web Crypto API 同时计算文本或本地文件的 SHA-256、SHA-512、SHA-384、SHA-1 摘要，并自动比对期望校验值。
- [随机转盘抽签与分组](https://xingzuoshe.cn/office/random-picker.md): 零依赖使用 crypto.getRandomValues 密码学随机数的公平转盘抽奖器与名单随机分组工具。
