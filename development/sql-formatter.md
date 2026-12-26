---
title: "SQL 格式化与压缩"
description: "本地美化排版或单行压缩 SQL，支持 Standard SQL、MySQL、PostgreSQL、SQLite、T-SQL 与 BigQuery。"
url: "https://xingzuoshe.cn/development/sql-formatter/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# SQL 格式化与压缩

> 本地美化排版或单行压缩 SQL，支持 Standard SQL、MySQL、PostgreSQL、SQLite、T-SQL 与 BigQuery。

- **在线使用**: https://xingzuoshe.cn/development/sql-formatter/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 粘贴原始 SQL，选择方言、关键字大小写与缩进方式。
2. 点击「格式化」获得整洁排版，或点击「压缩」生成单行 SQL。
3. 一键复制结果使用。

## 下载与限制

首次格式化需从 jsDelivr 加载 sql-formatter；仅本地排版，不会连接任何数据库。

## 模式对比

| 模式 | 特点 | 适用 |
| --- | --- | --- |
| 格式化 | 分行缩进、关键字大小写规范 | 代码评审与文档 |
| 压缩 | 去注释转单行 | 日志与接口参数 |

## 常见问题

### 支持哪些数据库方言？

支持 Standard SQL、MySQL、PostgreSQL、SQLite、T-SQL 与 BigQuery。

### 会连接我的数据库吗？

不会，纯前端文本排版，不执行 SQL。

### 支持 Tab 缩进吗？

支持 2 空格、4 空格与 Tab 缩进。

## 相关工具

- [JSON 转代码类型](https://xingzuoshe.cn/development/json-to-types.md): 零依赖将 JSON 一键生成 TypeScript interface、Zod Schema、JSON Schema、Go struct、Rust Serde、Python Pydantic 与 Java class。
- [JSON / YAML / CSV 互转](https://xingzuoshe.cn/development/data-format-converter.md): 在浏览器本地双向互转 JSON、YAML 与 CSV，支持自定义分隔符与带 UTF-8 BOM 的 Excel 友好导出。
- [文本差异对比](https://xingzuoshe.cn/development/text-diff.md): 在浏览器本地逐行和行内对比两段文本或代码，支持并排/统一视图与补丁复制。
