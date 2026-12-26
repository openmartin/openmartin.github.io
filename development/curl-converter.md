---
title: "cURL 转代码"
description: "零依赖解析 cURL 命令，一键生成 JavaScript fetch、Python requests、Go net/http 与 Java HttpClient 代码。"
url: "https://xingzuoshe.cn/development/curl-converter/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# cURL 转代码

> 零依赖解析 cURL 命令，一键生成 JavaScript fetch、Python requests、Go net/http 与 Java HttpClient 代码。

- **在线使用**: https://xingzuoshe.cn/development/curl-converter/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 粘贴单行或多行 cURL 命令（支持 \ 续行符）。
2. 选择目标语言，自动解析方法、请求头、请求体与 Basic Auth。
3. 点击「复制结果」粘贴到项目中。

## 下载与限制

零外部依赖，覆盖常见 -X/-H/-d/-u/--url 参数；复杂 shell 变量或表单上传建议人工核对。

## 支持目标对比

| 语言 | 输出 API | 适用 |
| --- | --- | --- |
| JS / Python | fetch / requests | 前端脚本与原型验证 |
| Go / Java | net/http / HttpClient | 后端服务集成 |

## 常见问题

### 支持多行 cURL 吗？

支持，自动合并反斜杠 \ 续行符。

### 支持 -u Basic Auth 吗？

支持，JS 会生成 Authorization Basic 头，Python 生成 auth 元组。

### 需要上传接口密钥吗？

不需要，全部在本地解析，Token 不会离开浏览器。

## 相关工具

- [JSON 格式化](https://xingzuoshe.cn/development/json-formatter.md): 校验、格式化或压缩 JSON 数据。
- [Base64 编解码与文件 Data URI](https://xingzuoshe.cn/development/encode-hash.md): 零依赖在浏览器本地实时进行 UTF-8 文本 Base64 / URL-Safe 编码与解码，并支持拖拽任意文件一键生成 Data URI。
- [.gitignore 生成器](https://xingzuoshe.cn/development/gitignore-generator.md): 零依赖组合 22 套常用语言、框架、IDE 与系统模板，自动去重规则并支持追加自定义行一键导出 .gitignore。
