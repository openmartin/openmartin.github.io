---
title: "CSV / 表格图表生成器"
description: "将 CSV/TSV 数据快速渲染为柱状图、折线图、饼图、环形图、散点图与雷达图，导出 2x 高清 PNG。"
url: "https://xingzuoshe.cn/office/chart-maker/"
lang: "zh-CN"
category: "办公工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# CSV / 表格图表生成器

> 将 CSV/TSV 数据快速渲染为柱状图、折线图、饼图、环形图、散点图与雷达图，导出 2x 高清 PNG。

- **在线使用**: https://xingzuoshe.cn/office/chart-maker/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 粘贴含表头的 CSV 或 TSV 数据（首列为类别，后续列为数值）。
2. 选择图表类型并填写标题，点击「生成图表」。
3. 点击「下载 PNG」导出 2x 分辨率图表图片。

## 下载与限制

首次使用从 jsDelivr 加载 ECharts 5；复杂大数据集建议先抽样汇总。

## 图表适用场景

| 类型 | 适合数据 | 导出 |
| --- | --- | --- |
| 柱状/折线 | 分类对比与趋势 | 2x PNG |
| 饼图/环形/雷达 | 占比与多维评估 | 2x PNG |

## 常见问题

### 支持多序列数据吗？

支持，第 1 列为类别，第 2 列起每列作为一个数据系列。

### 直接粘贴 Excel 内容可以吗？

可以，自动识别 Tab 分隔的 TSV。

### 会上传业务数据吗？

不会，ECharts 完全在本地渲染。

## 相关工具

- [Excel / CSV 在线查看与转换](https://xingzuoshe.cn/office/spreadsheet-tool.md): 本地打开 .xlsx / .csv / .tsv，切换工作表、关键词筛选，并互转导出 CSV、JSON 与 Excel。
- [Markdown 表格可视化编辑器](https://xingzuoshe.cn/office/markdown-table-editor.md): 零依赖可视化编辑表格、设置列对齐并从 CSV/TSV/Markdown 导入，导出 Markdown/HTML/CSV/LaTeX。
- [JSON / YAML / CSV 互转](https://xingzuoshe.cn/development/data-format-converter.md): 在浏览器本地双向互转 JSON、YAML 与 CSV，支持自定义分隔符与带 UTF-8 BOM 的 Excel 友好导出。
