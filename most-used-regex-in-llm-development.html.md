---
title: "大模型开发中常用的正则表达式"
description: "大模型开发中常用的正则表达式"
url: "https://xingzuoshe.cn/most-used-regex-in-llm-development.html"
lang: "zh-CN"
date: "2025-08-20"
author: "Martin"
category: "Python"
tags: ["python"]
---

# 大模型开发中常用的正则表达式

- **原文链接**: https://xingzuoshe.cn/most-used-regex-in-llm-development.html
- **发布日期**: 2025-08-20 | **分类**: Python

## 提取 JSON

```
match = re.search(r'```json\s*([\s\S]*?)\s*```', text, re.MULTILINE)
if match:
    json_code = match.group(0)
```

提取出来还要去掉开头的 &#96;&#96;&#96;json 和 结尾的 &#96;&#96;&#96;

## 提取 XML

```python
match = re.search(r'```xml\s*([\s\S]*?)\s*```', text, re.MULTILINE)
if match:
    xml_code = match.group(0)
```

提取出来还要去掉开头的 &#96;&#96;&#96;xml 和 结尾的 &#96;&#96;&#96;

## 去掉 think 标签

```python
cleaned_response = re.sub(r"<think>.*?</think>", "", response, flags=re.DOTALL)
```
