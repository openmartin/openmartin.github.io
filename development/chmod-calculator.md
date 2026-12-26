---
title: "Linux chmod 权限计算器"
description: "零依赖可视化勾选所有者、用户组与其他人的读/写/执行权限，双向同步换算八进制数字与符号权限并一键复制 chmod 命令。"
url: "https://xingzuoshe.cn/development/chmod-calculator/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Linux chmod 权限计算器

> 零依赖可视化勾选所有者、用户组与其他人的读/写/执行权限，双向同步换算八进制数字与符号权限并一键复制 chmod 命令。

- **在线使用**: https://xingzuoshe.cn/development/chmod-calculator/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 勾选 Owner / Group / Other 的 R/W/X 权限格，或直接输入三位八进制数字（如 755、644、600）。
2. 也可直接点击上方常用权限预设一键切换。
3. 点击符号权限（如 rwxr-xr-x）或「复制命令」直接粘贴到终端运行。

## 下载与限制

零外部依赖，覆盖标准 Linux 文件/目录三位八进制权限（000–777）。

## Linux 常见 chmod 权限速查

| 八进制 | 符号权限 | 常见用途 |
| --- | --- | --- |
| 755 | rwxr-xr-x | 可执行脚本与目录默认权限 |
| 644 | rw-r--r-- | 普通配置文件、网页与文档 |
| 600 / 400 | rw------- / r-------- | SSH 私钥（~/.ssh/id_rsa）与敏感凭证 |

## 常见问题

### 755 和 644 有什么区别？

755 赋予所有用户执行（x）权限，常用于目录和脚本；644 仅可读可写，适合普通文本与静态文件。

### 为什么 SSH 私钥推荐 600 或 400？

SSH 客户端出于安全要求拒绝使用对同组或其他用户可读的私钥，600 仅限所有者读写。

### 可以直接输入八进制数字反查吗？

可以，输入三位八进制数字后上方 R/W/X 复选框、符号和命令会自动同步。

## 相关工具

- [IPv4 CIDR 子网计算器](https://xingzuoshe.cn/development/net-chmod-calc.md): 零依赖计算 IPv4 CIDR 网络地址、广播地址、子网掩码、反掩码、可用主机范围、总地址数与二进制掩码，点击任意结果一键复制。
- [.gitignore 生成器](https://xingzuoshe.cn/development/gitignore-generator.md): 零依赖组合 22 套常用语言、框架、IDE 与系统模板，自动去重规则并支持追加自定义行一键导出 .gitignore。
- [任意进制转换器](https://xingzuoshe.cn/office/base-converter.md): 零依赖基于 BigInt 精确支持 2 至 36 进制任意大整数互转，实时同步输出 BIN / OCT / DEC / HEX / BASE32 / BASE36，点击即复制。
