---
title: "Java 反编译器"
description: "在浏览器本地反编译 Java .class 与 JAR / WAR 文件，可切换 CFR 与 Vineflower 引擎，按包浏览类、高亮查看源码并导出全部 .java 源码 ZIP，文件不上传服务器。"
url: "https://xingzuoshe.cn/development/java-decompiler/"
lang: "zh-CN"
category: "开发工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Java 反编译器

> 在浏览器本地反编译 Java .class 与 JAR / WAR 文件，可切换 CFR 与 Vineflower 引擎，按包浏览类、高亮查看源码并导出全部 .java 源码 ZIP，文件不上传服务器。

- **在线使用**: https://xingzuoshe.cn/development/java-decompiler/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖入或选择一个或多个 .class、JAR、WAR、EAR 或 ZIP 文件（总计不超过 200 MB），也可点击「试用示例」体验。
2. 在左侧按包浏览或搜索类名，点击任意类即可查看带语法高亮与行号的 Java 源码及字节码版本。
3. 可随时切换 CFR 0.152 与 Vineflower 1.12 引擎对比输出，并复制源码、下载单个 .java 或一键导出全部源码 ZIP。

## 下载与限制

首次反编译按需从 jsDelivr 加载 CFR（约 3.1–6.4 MB）或 Vineflower（约 3.8–4.3 MB）及 fflate 解压组件，之后复用浏览器缓存。不会自动展开嵌套在 JAR/WAR 内部的依赖 JAR；混淆或缺失调试符号的类会保留原始变量名与合成结构。

## 内置反编译引擎对比

| 引擎 | 特点 | 适用场景 |
| --- | --- | --- |
| CFR 0.152 | 兼容性广，支持经典 Java 8 到现代语法，对复杂控制流容错稳健 | 日常查看第三方 JAR、快速排查旧版本或混合版本字节码 |
| Vineflower 1.12 | 基于 Fernflower 深度演进，对 record、switch 表达式、泛型与 Lambda 还原更贴近手写风格 | 阅读现代 Java 17/21 代码、对比结构更清晰的可读源码 |

## 常见问题

### 上传的 .class 和 JAR 文件会发送到服务器吗？

不会。压缩包解压、类头解析和 CFR / Vineflower 反编译全部在浏览器 Web Worker 中本地完成，文件不会离开你的设备。

### 支持 Spring Boot Fat JAR 或 WAR 包吗？

支持直接提取其中的顶层类以及 BOOT-INF/classes、WEB-INF/classes 下的业务 .class 文件。出于性能考虑，不会自动递归展开嵌套的依赖 JAR，如需查看某个依赖 JAR 可先解压后单独打开。

### 为什么内部类（Outer$Inner.class）没有单独显示在左侧列表？

当外部类同时存在时，反编译器会自动把嵌套类与匿名类合并还原到外部类源码中；如果只单独上传了某个内部类 .class，它仍会出现在列表中并可单独反编译。

### 如果某个类反编译结果不理想或报错怎么办？

可以直接在顶部下拉框将引擎从 CFR 0.152 切换为 Vineflower 1.12（或反向切换），两者对语法糖和异常处理表的还原策略不同，经常能互补。

## 相关工具

- [压缩包解压与打包](https://xingzuoshe.cn/office/archive-tool.md): 在浏览器本地查看、逐文件解压 ZIP / TAR / TAR.GZ，并将多文件打包下载 ZIP 或 TAR。
- [JSON 转代码类型](https://xingzuoshe.cn/development/json-to-types.md): 零依赖将 JSON 一键生成 TypeScript interface、Zod Schema、JSON Schema、Go struct、Rust Serde、Python Pydantic 与 Java class。
- [文本差异对比](https://xingzuoshe.cn/development/text-diff.md): 在浏览器本地逐行和行内对比两段文本或代码，支持并排/统一视图与补丁复制。
