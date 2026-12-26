---
title: "任意进制转换器"
description: "零依赖基于 BigInt 精确支持 2 至 36 进制任意大整数互转，实时同步输出 BIN / OCT / DEC / HEX / BASE32 / BASE36，点击即复制。"
url: "https://xingzuoshe.cn/office/base-converter/"
lang: "zh-CN"
category: "办公工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 任意进制转换器

> 零依赖基于 BigInt 精确支持 2 至 36 进制任意大整数互转，实时同步输出 BIN / OCT / DEC / HEX / BASE32 / BASE36，点击即复制。

- **在线使用**: https://xingzuoshe.cn/office/base-converter/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 输入待转换整数（或点击上方快速示例），设置原进制与目标进制（2–36）。
2. 点击「互换」可快速反向转换，实时查看主结果与下方六种常用进制同步结果。
3. 点击主结果或任意进制卡片即可一键复制到剪贴板。

## 下载与限制

零外部依赖，使用浏览器原生 BigInt 精确运算，支持超大整数无精度丢失（仅支持整数）。

## 常见进制与编程场景对照

| 进制 | 可用字符 | 典型用途 |
| --- | --- | --- |
| BIN (2) / OCT (8) | 0–1 / 0–7 | 位运算、Linux chmod 权限 |
| DEC (10) / HEX (16) | 0–9 / 0–9A–F | 日常数值、颜色码、内存地址 |
| BASE32 / BASE36 | 0–9A–Z | 短链 ID、订单号与紧凑编码 |

## 常见问题

### 支持超过 53 位的超大整数吗？

支持，底层采用 JavaScript 原生 BigInt 运算，任意长度整数均可精确互转不丢失精度。

### 支持输入负数或小数吗？

支持带负号的整数转换；当前专注于整数进制转换，暂不支持浮点小数部分。

### 怎么快速复制转换结果？

点击顶部大号结果框或下方 BIN/OCT/DEC/HEX/BASE32/BASE36 任意卡片即可一键复制。

## 相关工具

- [单位与 CSS 换算器](https://xingzuoshe.cn/office/unit-converter.md): 零依赖换算长度、重量、温度、面积、速度、SI/IEC 存储容量全单位对照表，并支持 CSS px ↔ rem / vw 换算与一键复制。
- [IPv4 CIDR 子网计算器](https://xingzuoshe.cn/development/net-chmod-calc.md): 零依赖计算 IPv4 CIDR 网络地址、广播地址、子网掩码、反掩码、可用主机范围、总地址数与二进制掩码，点击任意结果一键复制。
- [Base64 编解码与文件 Data URI](https://xingzuoshe.cn/development/encode-hash.md): 零依赖在浏览器本地实时进行 UTF-8 文本 Base64 / URL-Safe 编码与解码，并支持拖拽任意文件一键生成 Data URI。
