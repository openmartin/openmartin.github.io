---
title: "单位与 CSS 换算器"
description: "零依赖换算长度、重量、温度、面积、速度、SI/IEC 存储容量全单位对照表，并支持 CSS px ↔ rem / vw 换算与一键复制。"
url: "https://xingzuoshe.cn/office/unit-converter/"
lang: "zh-CN"
category: "办公工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 单位与 CSS 换算器

> 零依赖换算长度、重量、温度、面积、速度、SI/IEC 存储容量全单位对照表，并支持 CSS px ↔ rem / vw 换算与一键复制。

- **在线使用**: https://xingzuoshe.cn/office/unit-converter/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 在「物理单位与存储换算」选择类别、输入数值与单位，查看下方全单位实时对照矩阵。
2. 切换到「CSS px ↔ rem / vw」输入像素、根字号与视口宽度。
3. 点击任意结果卡片即可一键复制到剪贴板。

## 下载与限制

零外部依赖，存储容量同时支持十进制 SI（MB/GB）与二进制 IEC（MiB/GiB）。

## 存储单位区别

| 标准 | 换算倍率 | 示例 |
| --- | --- | --- |
| SI 十进制 | 1 GB = 1000 MB | 硬盘厂商标称 |
| IEC 二进制 | 1 GiB = 1024 MiB | 操作系统显示 |

## 常见问题

### 超大整数进制转换会丢精度吗？

不会，使用 JS 原生 BigInt 精确计算。

### 支持负温度换算吗？

支持摄氏度、华氏度与开尔文相互转换。

### 需要联网吗？

不需要，零外部依赖。

## 相关工具

- [任意进制转换器](https://xingzuoshe.cn/office/base-converter.md): 零依赖基于 BigInt 精确支持 2 至 36 进制任意大整数互转，实时同步输出 BIN / OCT / DEC / HEX / BASE32 / BASE36，点击即复制。
- [CSS 渐变、阴影与毛玻璃生成器](https://xingzuoshe.cn/development/css-generator.md): 零依赖可视化生成线性/径向渐变、box-shadow 与毛玻璃 backdrop-filter 效果，实时预览并一键复制 CSS。
- [房贷计算器](https://xingzuoshe.cn/office/loan-interest.md): 零依赖计算等额本息与等额本金月供、总利息差额对比、本息占比环图、年度还款柱状图与完整还款计划 CSV 导出。
