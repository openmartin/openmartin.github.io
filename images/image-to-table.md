---
title: "图片提取表格"
description: "快速或精确识别表格，预览并导出 Excel、Markdown。"
url: "https://xingzuoshe.cn/images/image-to-table/"
lang: "zh-CN"
category: "图片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 图片提取表格

> 快速或精确识别表格，预览并导出 Excel、Markdown。

- **在线使用**: https://xingzuoshe.cn/images/image-to-table/
- **本地处理**: 文件和输入内容在浏览器中本地处理，不上传服务器。

## 操作步骤

1. 拖拽或选择一张裁剪完整、方向正确的表格图片。
2. 选择快速或精确模式，确认下载提示后点击开始识别。
3. 对照原图核对合并关系，双击单元格或使用输入栏校对文字，下载 Excel、Markdown、CSV 或结构 JSON。

## 下载与限制

快速模式模型与字典约 39.0 MB，精确模式约 412.7 MB，均需运行组件；首次下载总量见模式提示。Excel 保留识别的合并单元格，Markdown 和 CSV 的文字只放在合并区域左上角。复杂排版、低分辨率和手写内容可能识别失败，请核对结果。

## 识别模式与导出格式对比

| 模式 / 格式 | 下载量或结构特性 | 推荐场景 |
| --- | --- | --- |
| 快速模式 (SLANet+) | 模型与字典约 39.0 MB，下载快、耗时短 | 边框清晰、结构规整的常规表格截图 |
| 精确模式 (TableFormer) | 模型与字典约 412.7 MB，结构还原更准 | 多层表头、跨行跨列合并单元格或无框表格 |
| Excel (.xlsx) | 保留已识别和手动调整后的合并单元格（首次加载 ~0.94 MB 导出组件） | 财务报表、数据清单的二次统计与打印 |
| Markdown / CSV / JSON | Markdown 与 CSV 合并文字写入左上角；JSON 保留合并结构 | 技术文档、数据分析脚本或程序二次处理 |

## 常见问题

### 如何提高表格图片识别准确率？

上传前尽量将图片裁剪为仅包含单个完整表格，并确保画面正向不倾斜、字体清晰。遇到合并表头或无框线表格时，切换到「精确模式」效果更稳定。

### Excel、Markdown 和 CSV 导出有什么区别？

Excel (.xlsx) 会完整保留跨行和跨列合并关系；Markdown（默认将首行作为表头）和 CSV 无法表达合并单元格，因此文字只会写入合并区域的左上角单元格。

### 识别结果里有个别错字或合并错误可以直接修改吗？

可以。识别完成后可双击表格单元格或使用上方输入栏修改文字，也支持撤销、重做、选区合并与取消合并，导出时会直接使用你编辑后的最新内容。

## 相关工具

- [Excel / CSV 在线查看与转换](https://xingzuoshe.cn/office/spreadsheet-tool.md): 本地打开 .xlsx / .csv / .tsv，切换工作表、关键词筛选，并互转导出 CSV、JSON 与 Excel。
- [图片中文字识别](https://xingzuoshe.cn/images/image-to-text.md): PP-OCRv6 small 识别中文、英文和数字。
- [PDF 转 Markdown](https://xingzuoshe.cn/pdf/pdf-to-markdown.md): 逐页识别 PDF 文字与表格，下载 Markdown 或打包导出图片。
