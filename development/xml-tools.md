---
title: "XML 工具箱"
description: "零依赖格式化/压缩 XML、XML 转 JSON、浏览器原生 XPath 查询以及 HTML 实体编码解码。"
url: "https://xingzuoshe.cn/development/xml-tools/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# XML 工具箱

> 零依赖格式化/压缩 XML、XML 转 JSON、浏览器原生 XPath 查询以及 HTML 实体编码解码。

- **在线使用**: https://xingzuoshe.cn/development/xml-tools/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 粘贴 XML 或 HTML 文本到左侧输入框。
2. 点击格式化、压缩、转 JSON、实体编码/解码或执行 XPath 查询。
3. 点击「复制结果」获取输出。

## 下载与限制

零外部依赖，基于浏览器原生 DOMParser 与 XPath evaluator，严格校验标签闭合。

## 功能说明

| 功能 | 底层实现 | 特点 |
| --- | --- | --- |
| 格式化 / 压缩 | 纯 JS 分词缩进 | 零依赖毫秒级 |
| 转 JSON / XPath | DOMParser / evaluate | 严格校验标签闭合 |

## 常见问题

### XPath 报语法错误怎么办？

先确保 XML 格式合法，并检查如 //item/name 的路径语法。

### XML 属性会保留吗？

会的，转 JSON 时会存放在 @attributes 字段中。

### 需要下载外部库吗？

不需要，零外部依赖。

## 相关工具

- [JSON / YAML / CSV 互转](https://xingzuoshe.cn/development/data-format-converter.md): 在浏览器本地双向互转 JSON、YAML 与 CSV，支持自定义分隔符与带 UTF-8 BOM 的 Excel 友好导出。
- [JSON 格式化](https://xingzuoshe.cn/development/json-formatter.md): 校验、格式化或压缩 JSON 数据。
- [SQL 格式化与压缩](https://xingzuoshe.cn/development/sql-formatter.md): 本地美化排版或单行压缩 SQL，支持 Standard SQL、MySQL、PostgreSQL、SQLite、T-SQL 与 BigQuery。
