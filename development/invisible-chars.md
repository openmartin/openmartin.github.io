---
title: "隐藏字符检测与清理"
description: "零依赖检测并高亮零宽空格、BOM、不换行空格与双向控制符，一键清理并规范引号与空格。"
url: "https://xingzuoshe.cn/development/invisible-chars/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 隐藏字符检测与清理

> 零依赖检测并高亮零宽空格、BOM、不换行空格与双向控制符，一键清理并规范引号与空格。

- **在线使用**: https://xingzuoshe.cn/development/invisible-chars/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 粘贴待检查文本（或点击「载入示例」体验）。
2. 在预览区查看高亮标出的隐藏 Unicode 码点与计数。
3. 按需勾选转换选项，点击「清理隐藏字符」或「复制清理结果」。

## 下载与限制

零外部依赖，完全在浏览器内存处理，不会上传任何敏感日志或文档。

## 常见隐藏字符

| 码点 | 名称 | 影响 |
| --- | --- | --- |
| U+200B / U+FEFF | 零宽空格 / BOM | 导致字符串比对失败或解析异常 |
| U+00A0 / U+202E | 不换行空格 / 方向反转 | 排版异常或欺骗性显示 |

## 常见问题

### 为什么复制过来的代码跑不通？

常见原因是混入了零宽空格（U+200B）、BOM 或全角弯引号。

### 清理会影响正常中文或 Emoji 吗？

不会，仅移除指定控制字符并按勾选项转换空格与引号。

### 需要联网吗？

不需要，零外部依赖。

## 相关工具

- [文本差异对比](https://xingzuoshe.cn/development/text-diff.md): 在浏览器本地逐行和行内对比两段文本或代码，支持并排/统一视图与补丁复制。
- [正则表达式测试器](https://xingzuoshe.cn/development/regex-tester.md): 实时匹配高亮正则表达式、查看捕获组明细、预览替换结果，并内置常用预设模板。
- [文本批量处理](https://xingzuoshe.cn/office/text-utilities.md): 零依赖在浏览器本地完成文本行去重、升降序/数字/长度排序、反转、去空行、批量前后缀包裹与命名风格转换（camel/snake/kebab）。
