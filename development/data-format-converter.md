---
title: "JSON / YAML / CSV 互转"
description: "在浏览器本地双向互转 JSON、YAML 与 CSV，支持自定义分隔符与带 UTF-8 BOM 的 Excel 友好导出。"
url: "https://xingzuoshe.cn/development/data-format-converter/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# JSON / YAML / CSV 互转

> 在浏览器本地双向互转 JSON、YAML 与 CSV，支持自定义分隔符与带 UTF-8 BOM 的 Excel 友好导出。

- **在线使用**: https://xingzuoshe.cn/development/data-format-converter/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 选择输入和输出格式（JSON / YAML / CSV），粘贴源数据或点击填入示例。
2. 按需调整 CSV 分隔符、JSON 缩进及 UTF-8 BOM 选项。
3. 点击「开始转换」，完成后复制或下载文件。

## 下载与限制

仅在本地浏览器处理，不上传数据。涉及 YAML 时按需加载 js-yaml 组件。

## 格式转换特点

| 方向 | 说明 | 注意事项 |
| --- | --- | --- |
| JSON ↔ YAML | 完整保留嵌套对象与数组 | 适合 K8s / Docker / CI 配置 |
| JSON → CSV | 扁平对象数组转表格文本 | 默认加 UTF-8 BOM 防 Excel 乱码 |
| CSV → JSON | RFC 4180 引号与转义解析 | 首行作为 JSON 键名 |

## 常见问题

### 为什么导出 CSV 要勾选 UTF-8 BOM？

Excel 在 Windows 上打开无 BOM 的 UTF-8 CSV 容易出现中文乱码，加上 BOM 可自动识别。

### 支持 YAML 锚点与多行字符串吗？

使用 js-yaml 4.1.0 标准安全解析，支持常用 YAML 语法。

### 敏感配置文件会上传吗？

不会，所有转换都在本地完成。

## 相关工具

- [JSON 格式化](https://xingzuoshe.cn/development/json-formatter.md): 校验、格式化或压缩 JSON 数据。
- [XML 工具箱](https://xingzuoshe.cn/development/xml-tools.md): 零依赖格式化/压缩 XML、XML 转 JSON、浏览器原生 XPath 查询以及 HTML 实体编码解码。
- [Excel / CSV 在线查看与转换](https://xingzuoshe.cn/office/spreadsheet-tool.md): 本地打开 .xlsx / .csv / .tsv，切换工作表、关键词筛选，并互转导出 CSV、JSON 与 Excel。
