---
title: "JSON 格式化"
description: "校驗、格式化或壓縮 JSON 資料。"
url: "https://xingzuoshe.cn/zh-hant/development/json-formatter/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# JSON 格式化

> 校驗、格式化或壓縮 JSON 資料。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/json-formatter/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 貼上 JSON。
2. 選擇格式化或壓縮。
3. 複製處理結果。

## 下載與限制

僅接受標準 JSON，不執行輸入中的代碼。

## 格式化與壓縮模式比較

| 操作 | 輸出格式 | 常見用途 |
| --- | --- | --- |
| 格式化 | 兩格縮排並換行，同時執行語法驗證 | 檢視 API 回傳結構、除錯巢狀欄位與撰寫文件 |
| 壓縮 | 移除所有多餘空白與換行，輸出緊湊單行 | 縮小請求資料、環境變數與設定檔體積 |

## 常見問題

### 支援 JSON5、單引號、註解或尾隨逗號嗎？

不支援。工具嚴格依照 RFC 8259 標準解析 JSON，鍵名與字串必須使用英文雙引號，且不可含註解或結尾多餘逗號。

### 需要下載模型或上傳資料到伺服器嗎？

都不需要。完全由瀏覽器原生引擎即時處理，零外部下載，資料不離開目前分頁。

### 貼上不可信來源的文字會有執行風險嗎？

不會。輸入只會被當作純資料解析，絕不執行任何程式碼。

## 相關工具

- [JSON / YAML / CSV 互轉](https://xingzuoshe.cn/zh-hant/development/data-format-converter.md): 在瀏覽器本地雙向互轉 JSON、YAML 與 CSV，支援分隔符與 UTF-8 BOM 匯出。
- [JSON 轉程式碼型別](https://xingzuoshe.cn/zh-hant/development/json-to-types.md): 零依賴將 JSON 一鍵產生 TypeScript、Zod Schema、JSON Schema、Go struct、Rust Serde、Python Pydantic 與 Java class。
- [文字差異比對](https://xingzuoshe.cn/zh-hant/development/text-diff.md): 在瀏覽器本機逐行與行內比對兩段文字或程式碼，支援並排/統一檢視與複製 Unified Diff 補丁。
