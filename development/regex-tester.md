---
title: "正则表达式测试器"
description: "实时匹配高亮正则表达式、查看捕获组明细、预览替换结果，并内置常用预设模板。"
url: "https://xingzuoshe.cn/development/regex-tester/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 正则表达式测试器

> 实时匹配高亮正则表达式、查看捕获组明细、预览替换结果，并内置常用预设模板。

- **在线使用**: https://xingzuoshe.cn/development/regex-tester/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 输入正则表达式或选择常用预设，并勾选需要的标志位（g/i/m/s/u）。
2. 粘贴测试文本查看实时高亮匹配与捕获组明细表。
3. 如需批量替换，输入替换模板并一键复制结果。

## 下载与限制

零外部依赖与下载，完全在浏览器本地运行。为防止卡顿，单次最多显示 2000 条匹配记录。

## 常用标志位说明

| 标志位 | 含义 | 适用场景 |
| --- | --- | --- |
| g | 全局匹配 | 找出全部符合项 |
| i | 忽略大小写 | 匹配英文邮箱或标签 |
| m | 多行模式 | 让 ^/$ 匹配每行首尾 |
| s | dotAll 模式 | 让 . 匹配换行符 |

## 常见问题

### 如何提取 Markdown 代码块或 LLM 输出？

在上方预设下拉中选择「Markdown 代码块」，即可直接测试匹配代码语言与正文。

### 匹配数据会离开浏览器吗？

不会，纯原生 RegExp 内存执行，零外部脚本下载。

### 为什么超过 2000 条会截断？

避免病态匹配导致浏览器页面卡顿。

## 相关工具

- [文本差异对比](https://xingzuoshe.cn/development/text-diff.md): 在浏览器本地逐行和行内对比两段文本或代码，支持并排/统一视图与补丁复制。
- [隐藏字符检测与清理](https://xingzuoshe.cn/development/invisible-chars.md): 零依赖检测并高亮零宽空格、BOM、不换行空格与双向控制符，一键清理并规范引号与空格。
- [文本批量处理](https://xingzuoshe.cn/office/text-utilities.md): 零依赖在浏览器本地完成文本行去重、升降序/数字/长度排序、反转、去空行、批量前后缀包裹与命名风格转换（camel/snake/kebab）。
