---
title: "IPv4 CIDR 子网计算器"
description: "零依赖计算 IPv4 CIDR 网络地址、广播地址、子网掩码、反掩码、可用主机范围、总地址数与二进制掩码，点击任意结果一键复制。"
url: "https://xingzuoshe.cn/development/net-chmod-calc/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# IPv4 CIDR 子网计算器

> 零依赖计算 IPv4 CIDR 网络地址、广播地址、子网掩码、反掩码、可用主机范围、总地址数与二进制掩码，点击任意结果一键复制。

- **在线使用**: https://xingzuoshe.cn/development/net-chmod-calc/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 输入如 192.168.10.42/24 的 IPv4 CIDR，或点击上方常用网段预设（/24、/8、/20、/28、/30）。
2. 即时查看网络地址、广播地址、掩码、反掩码、首尾可用 IP 与二进制掩码。
3. 点击任意卡片即可一键复制到剪贴板。

## 下载与限制

零外部依赖，支持 IPv4 /0 至 /32 前缀（/31、/32 按 RFC 规则计算）。

## 常见 chmod 权限

| 八进制 | 符号 | 用途 |
| --- | --- | --- |
| 755 | rwxr-xr-x | 目录与可执行脚本 |
| 644 | rw-r--r-- | 常规静态文件与配置 |

## 常见问题

### 如何快速计算 IPv4 CIDR 子网掩码和可用主机范围？

输入如 192.168.10.42/24 的 CIDR 地址或点击常用前缀预设（/24、/20、/28、/30），即可即时得出网络地址、广播地址、子网掩码、反掩码、首尾可用 IP 与二进制掩码。

### /31 和 /32 网段是如何计算的？

点对点链路 /31 遵循 RFC 3021 规范（2 个可用地址），/32 代表单主机路由（1 个可用地址）。

### 可以快速复制单个计算结果吗？

可以。点击任意结果卡片即可一键复制 IP、子网掩码或二进制掩码，零外部依赖、纯本地运算。

## 相关工具

- [Linux chmod 权限计算器](https://xingzuoshe.cn/development/chmod-calculator.md): 零依赖可视化勾选所有者、用户组与其他人的读/写/执行权限，双向同步换算八进制数字与符号权限并一键复制 chmod 命令。
- [任意进制转换器](https://xingzuoshe.cn/office/base-converter.md): 零依赖基于 BigInt 精确支持 2 至 36 进制任意大整数互转，实时同步输出 BIN / OCT / DEC / HEX / BASE32 / BASE36，点击即复制。
- [cURL 转代码](https://xingzuoshe.cn/development/curl-converter.md): 零依赖解析 cURL 命令，一键生成 JavaScript fetch、Python requests、Go net/http 与 Java HttpClient 代码。
