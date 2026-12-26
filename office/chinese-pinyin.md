---
title: "汉字转拼音"
description: "在浏览器本地将中文转换为带声调、数字声调、无声调或声母首字母拼音，支持上方注音对照预览与姓氏多音字模式。"
url: "https://xingzuoshe.cn/office/chinese-pinyin/"
lang: "zh-CN"
category: "办公工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 汉字转拼音

> 在浏览器本地将中文转换为带声调、数字声调、无声调或声母首字母拼音，支持上方注音对照预览与姓氏多音字模式。

- **在线使用**: https://xingzuoshe.cn/office/chinese-pinyin/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 输入或粘贴中文文本（或点击「载入示例」）。
2. 选择声调格式（带声调/数字/无声调/首字母）、分隔符，并按需勾选「姓氏多音字」。
3. 点击「汉字转拼音」查看纯文本结果与注音对照预览，一键复制使用。

## 下载与限制

首次转换按需从 jsDelivr 加载 pinyin-pro 组件，全部处理均在本地浏览器完成。

## 四种拼音输出格式对比

| 格式 | 示例（「中文」） | 适用场景 |
| --- | --- | --- |
| 带声调符号 | zhōng wén | 汉语教学、儿童识字注音 |
| 数字声调 | zhong1 wen2 | 语言学标注、纯 ASCII 系统 |
| 无声调 / 首字母 | zhong wen / z w | 英文名拼写、文件名与搜索索引 |

## 常见问题

### 支持多音字和姓氏读音吗？

内置词组语境多音字识别，勾选「姓氏多音字」可按姓氏习惯读音（如单 Shàn、区 Ōu）。

### 上方注音预览是怎么实现的？

使用标准 HTML <ruby> 标签在每个汉字上方精准标注对应拼音，方便阅读与朗读对照。

### 转换需要上传中文内容到服务器吗？

不需要，首次使用从 CDN 按需加载 pinyin-pro 词典后即全程在本地运行。

## 相关工具

- [文本批量处理](https://xingzuoshe.cn/office/text-utilities.md): 零依赖在浏览器本地完成文本行去重、升降序/数字/长度排序、反转、去空行、批量前后缀包裹与命名风格转换（camel/snake/kebab）。
- [文字转音频](https://xingzuoshe.cn/audio/chinese-text-to-speech.md): 选择音色和语速，把中文文字转成普通话 WAV 音频。
- [隐藏字符检测与清理](https://xingzuoshe.cn/development/invisible-chars.md): 零依赖检测并高亮零宽空格、BOM、不换行空格与双向控制符，一键清理并规范引号与空格。
