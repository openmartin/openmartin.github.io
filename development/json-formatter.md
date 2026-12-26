---
title: "JSON 格式化"
description: "校验、格式化或压缩 JSON 数据。"
url: "https://xingzuoshe.cn/development/json-formatter/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# JSON 格式化

> 校验、格式化或压缩 JSON 数据。

- **在线使用**: https://xingzuoshe.cn/development/json-formatter/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 粘贴 JSON。
2. 选择格式化或压缩。
3. 复制处理结果。

## 下载与限制

仅接受标准 JSON，不执行输入中的代码。

## 格式化与压缩模式对比

| 操作 | 输出结果 | 常见用途 |
| --- | --- | --- |
| 格式化 | 按两空格自动缩进并换行，同时校验语法 | 排查接口返回结构、对比字段层级、文档示例展示 |
| 压缩 | 移除所有多余空格和换行，输出紧凑单行 JSON | 减小配置文件、API 请求体或日志存储体积 |

## 常见问题

### 支持 JSON5、单引号、注释或末尾多余逗号吗？

不支持。工具严格按 RFC 8259 标准解析 JSON，属性名和字符串必须使用英文双引号，且不能包含 // 注释或对象/数组末尾多余逗号。

### 需要下载模型或把接口数据发到服务器吗？

不需要。JSON 格式化完全由浏览器原生解析器即时执行，零外部模型下载，所有敏感接口数据均留在你的本地标签页内。

### 粘贴包含可执行代码的文本会有安全风险吗？

不会。工具仅以纯数据格式解析文本，绝不使用 eval 执行任何输入内容，非法语法只会给出校验错误提示。

## 相关工具

- [JSON / YAML / CSV 互转](https://xingzuoshe.cn/development/data-format-converter.md): 在浏览器本地双向互转 JSON、YAML 与 CSV，支持自定义分隔符与带 UTF-8 BOM 的 Excel 友好导出。
- [JSON 转代码类型](https://xingzuoshe.cn/development/json-to-types.md): 零依赖将 JSON 一键生成 TypeScript interface、Zod Schema、JSON Schema、Go struct、Rust Serde、Python Pydantic 与 Java class。
- [文本差异对比](https://xingzuoshe.cn/development/text-diff.md): 在浏览器本地逐行和行内对比两段文本或代码，支持并排/统一视图与补丁复制。
