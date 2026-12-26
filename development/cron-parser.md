---
title: "Cron 表达式解析与生成器"
description: "零依赖实时解析与校验标准 5 位 Cron 表达式（分 时 日 月 周），内置交互式字段语法速查、常用预设与未来 10 次触发时间预览。"
url: "https://xingzuoshe.cn/development/cron-parser/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Cron 表达式解析与生成器

> 零依赖实时解析与校验标准 5 位 Cron 表达式（分 时 日 月 周），内置交互式字段语法速查、常用预设与未来 10 次触发时间预览。

- **在线使用**: https://xingzuoshe.cn/development/cron-parser/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 输入标准 5 位 Cron 表达式，或点击下方常用预设（每 5 分钟、工作日 09:00、每天 02:00 等）。
2. 点击分钟/小时/日期/月份/星期字段卡片查看对应取值范围与通配符语法速查。
3. 核对下方预览的接下来 10 次本地触发时间，确认无误后一键复制。

## 下载与限制

零外部依赖，支持标准 5 位 Cron 语法（分 时 日 月 周），暂不支持 6 位秒级或 Quartz 扩展。

## 5 位 Cron 字段取值速查

| 位置 | 字段 | 允许范围与符号 |
| --- | --- | --- |
| 第 1–2 位 | 分 / 时 | 0–59 / 0–23，支持 * , - / |
| 第 3–4 位 | 日 / 月 | 1–31 / 1–12，支持步进如 */2 |
| 第 5 位 | 星期 | 0–6（0 或 7 为周日，1–5 为工作日） |

## 常见问题

### 预览的触发时间是哪个时区？

基于您当前设备与浏览器的本地时区计算接下来 10 次触发时间。

### 支持步进和范围语法吗？

支持标准 5 位 Cron 的通配符 *、列表 ,、范围 - 与步进 /（如 */5、9-18）。

### 支持带秒的 6 位 Spring Cron 吗？

当前工具遵循标准 Unix/Linux 5 位 crontab 语法，输入 6 位会提示格式错误。

## 相关工具

- [Unix 时间戳与日期计算](https://xingzuoshe.cn/development/timestamp-cron.md): 零依赖在线进行 Unix 秒/毫秒时间戳与多时区互转、ISO 8601 换算，以及 ISO 周数、年内天数与工作日差计算。
- [正则表达式测试器](https://xingzuoshe.cn/development/regex-tester.md): 实时匹配高亮正则表达式、查看捕获组明细、预览替换结果，并内置常用预设模板。
- [Linux chmod 权限计算器](https://xingzuoshe.cn/development/chmod-calculator.md): 零依赖可视化勾选所有者、用户组与其他人的读/写/执行权限，双向同步换算八进制数字与符号权限并一键复制 chmod 命令。
