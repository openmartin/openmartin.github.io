---
title: "Unix 时间戳与日期计算"
description: "零依赖在线进行 Unix 秒/毫秒时间戳与多时区互转、ISO 8601 换算，以及 ISO 周数、年内天数与工作日差计算。"
url: "https://xingzuoshe.cn/development/timestamp-cron/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Unix 时间戳与日期计算

> 零依赖在线进行 Unix 秒/毫秒时间戳与多时区互转、ISO 8601 换算，以及 ISO 周数、年内天数与工作日差计算。

- **在线使用**: https://xingzuoshe.cn/development/timestamp-cron/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 在「Unix 时间戳」查看实时秒/毫秒时钟，输入任意时间戳即可同步输出多时区与 ISO 8601。
2. 在右侧选择日期时间实时反查 Unix 秒、毫秒与 ISO 字符串。
3. 切换到「ISO 周数与日期差」查询某日期第几周、年内天数及两个日期间的总天数与工作日。

## 下载与限制

零外部依赖，完全在浏览器本地运行。自动识别 10 位秒级与 13 位毫秒级时间戳。

## Cron 语法速查

| 字段 | 取值范围 | 常用符号 |
| --- | --- | --- |
| 分钟 | 0–59 | * / , - |
| 小时 | 0–23 | * / , - |
| 日期 / 月份 | 1–31 / 1–12 | * / , - |
| 星期 | 0–6（0=周日） | 7 也会自动按周日处理 |

## 常见问题

### 如何判断时间戳是秒还是毫秒？

工具会自动识别：绝对值小于 10^12 视为秒级，否则视为毫秒级。

### ISO 周数按什么规则计算？

按 ISO 8601 标准（每周从周一开始，包含当年首个周四的周为第 1 周）。

### 支持 6 位带秒的 Quartz Cron 吗？

目前专注于标准 Linux 5 位 Cron（分 时 日 月 周）。

## 相关工具

- [Cron 表达式解析与生成器](https://xingzuoshe.cn/development/cron-parser.md): 零依赖实时解析与校验标准 5 位 Cron 表达式（分 时 日 月 周），内置交互式字段语法速查、常用预设与未来 10 次触发时间预览。
- [JWT 令牌解析器](https://xingzuoshe.cn/development/jwt-decoder.md): 零依赖在浏览器本地解码 JSON Web Token（JWT），三段彩色高亮展示 Header、Payload、签名与过期状态，令牌绝不上传。
- [单位与 CSS 换算器](https://xingzuoshe.cn/office/unit-converter.md): 零依赖换算长度、重量、温度、面积、速度、SI/IEC 存储容量全单位对照表，并支持 CSS px ↔ rem / vw 换算与一键复制。
