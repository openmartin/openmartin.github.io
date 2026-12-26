---
title: "JSON / YAML / CSV 互轉"
description: "在瀏覽器本地雙向互轉 JSON、YAML 與 CSV，支援分隔符與 UTF-8 BOM 匯出。"
url: "https://xingzuoshe.cn/zh-hant/development/data-format-converter/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# JSON / YAML / CSV 互轉

> 在瀏覽器本地雙向互轉 JSON、YAML 與 CSV，支援分隔符與 UTF-8 BOM 匯出。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/data-format-converter/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇格式並貼上來源資料。
2. 調整分隔符、縮排與 BOM。
3. 轉換後複製或下載檔案。

## 下載與限制

純本地處理；YAML 時按需載入 js-yaml。

## 轉換說明

| 方向 | 特色 | 建議 |
| --- | --- | --- |
| JSON ↔ YAML | 保留巢狀結構 | 設定檔 |
| JSON → CSV | RFC 4180 標準 | Excel 建議加 BOM |

## 常見問題

### 為何加 UTF-8 BOM？

防止 Excel 開啟時中文亂碼。

### YAML 解析安全嗎？

js-yaml 4.1.0 預設安全載入。

### 會上傳設定檔嗎？

不會，完全本地轉換。

## 相關工具

- [JSON 格式化](https://xingzuoshe.cn/zh-hant/development/json-formatter.md): 校驗、格式化或壓縮 JSON 資料。
- [XML 工具箱](https://xingzuoshe.cn/zh-hant/development/xml-tools.md): 零相依格式化/壓縮 XML、XML 轉 JSON、原生 XPath 查詢與 HTML 實體編解碼。
- [Excel / CSV 線上檢視與轉換](https://xingzuoshe.cn/zh-hant/office/spreadsheet-tool.md): 本機開啟 .xlsx / .csv / .tsv、切換工作表、篩選並互轉 CSV、JSON 與 Excel。
