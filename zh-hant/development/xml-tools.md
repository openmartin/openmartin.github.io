---
title: "XML 工具箱"
description: "零相依格式化/壓縮 XML、XML 轉 JSON、原生 XPath 查詢與 HTML 實體編解碼。"
url: "https://xingzuoshe.cn/zh-hant/development/xml-tools/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# XML 工具箱

> 零相依格式化/壓縮 XML、XML 轉 JSON、原生 XPath 查詢與 HTML 實體編解碼。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/xml-tools/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 貼上 XML 或 HTML。
2. 點選格式化、壓縮、轉 JSON、編解碼或 XPath。
3. 複製輸出結果。

## 下載與限制

零外部相依（DOMParser 與原生 XPath）。

## 功能

| 功能 | 底層 | 特點 |
| --- | --- | --- |
| 格式化 / 壓縮 | 純 JS | 零相依毫秒級 |
| JSON / XPath | DOMParser / evaluate | 嚴格檢查閉合 |

## 常見問題

### XPath 語法錯誤？

請先確認 XML 標籤完整閉合。

### 會保留屬性嗎？

會，放在 @attributes 欄位。

### 零外部相依？

是的。

## 相關工具

- [JSON / YAML / CSV 互轉](https://xingzuoshe.cn/zh-hant/development/data-format-converter.md): 在瀏覽器本地雙向互轉 JSON、YAML 與 CSV，支援分隔符與 UTF-8 BOM 匯出。
- [JSON 格式化](https://xingzuoshe.cn/zh-hant/development/json-formatter.md): 校驗、格式化或壓縮 JSON 資料。
- [SQL 格式化與壓縮](https://xingzuoshe.cn/zh-hant/development/sql-formatter.md): 本機排版或單行壓縮 SQL，支援 Standard SQL、MySQL、PostgreSQL、SQLite、T-SQL 與 BigQuery。
