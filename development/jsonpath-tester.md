---
title: "JSONPath 在线查询器"
description: "零依赖在浏览器本地实时测试 JSONPath 表达式，支持点号路径、数组索引、通配符 [*] 与深度递归扫描 $..key，即时查看匹配结果。"
url: "https://xingzuoshe.cn/development/jsonpath-tester/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# JSONPath 在线查询器

> 零依赖在浏览器本地实时测试 JSONPath 表达式，支持点号路径、数组索引、通配符 [*] 与深度递归扫描 $..key，即时查看匹配结果。

- **在线使用**: https://xingzuoshe.cn/development/jsonpath-tester/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 在左侧粘贴 JSON 数据，在顶部输入 JSONPath 表达式（或点击快捷预设体验）。
2. 实时查看右侧匹配结果 JSON 与底部匹配项数统计。
3. 一键点击「复制结果」获取提取的数据。

## 下载与限制

零外部依赖，支持常用 JSONPath 语法（$.a.b、[*]、[0]、$..key）；复杂过滤脚本建议结合代码处理。

## 常用 JSONPath 语法速查

| 表达式 | 含义 | 示例 |
| --- | --- | --- |
| $.a.b | 按属性路径访问 | $.user.name |
| $.items[*].id | 遍历数组所有元素的指定字段 | $.items[*].title |
| $..price | 深度递归查找任意层级的同名键 | $..id |

## 常见问题

### 支持实时边输边查吗？

支持，修改 JSON 内容或 JSONPath 表达式后会自动防抖执行并更新匹配数量。

### 返回结果为什么总是数组？

符合标准 JSONPath 规范，所有匹配值都会按顺序以 JSON 数组返回以便统一处理。

### 测试的 JSON 数据会上传吗？

不会，全程零外部依赖，完全在浏览器内存本地求值。

## 相关工具

- [JSON 转代码类型](https://xingzuoshe.cn/development/json-to-types.md): 零依赖将 JSON 一键生成 TypeScript interface、Zod Schema、JSON Schema、Go struct、Rust Serde、Python Pydantic 与 Java class。
- [JSON 格式化](https://xingzuoshe.cn/development/json-formatter.md): 校验、格式化或压缩 JSON 数据。
- [XML 工具箱](https://xingzuoshe.cn/development/xml-tools.md): 零依赖格式化/压缩 XML、XML 转 JSON、浏览器原生 XPath 查询以及 HTML 实体编码解码。
