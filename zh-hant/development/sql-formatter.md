---
title: "SQL 格式化與壓縮"
description: "本機排版或單行壓縮 SQL，支援 Standard SQL、MySQL、PostgreSQL、SQLite、T-SQL 與 BigQuery。"
url: "https://xingzuoshe.cn/zh-hant/development/sql-formatter/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# SQL 格式化與壓縮

> 本機排版或單行壓縮 SQL，支援 Standard SQL、MySQL、PostgreSQL、SQLite、T-SQL 與 BigQuery。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/sql-formatter/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 貼上 SQL 並選擇方言、大小寫與縮排。
2. 執行格式化或壓縮。
3. 複製結果使用。

## 下載與限制

首次使用由 jsDelivr 載入 sql-formatter。

## 模式比較

| 模式 | 特點 | 適用 |
| --- | --- | --- |
| 格式化 | 分行縮排與關鍵字規範 | 程式碼審查 |
| 壓縮 | 移除註解轉單行 | 日誌與參數 |

## 常見問題

### 支援哪些方言？

Standard SQL、MySQL、PostgreSQL、SQLite、T-SQL 與 BigQuery。

### 會連線資料庫嗎？

不會，純前端排版。

### 支援 Tab 嗎？

支援 2 空白、4 空白與 Tab。

## 相關工具

- [JSON 轉程式碼型別](https://xingzuoshe.cn/zh-hant/development/json-to-types.md): 零依賴將 JSON 一鍵產生 TypeScript、Zod Schema、JSON Schema、Go struct、Rust Serde、Python Pydantic 與 Java class。
- [JSON / YAML / CSV 互轉](https://xingzuoshe.cn/zh-hant/development/data-format-converter.md): 在瀏覽器本地雙向互轉 JSON、YAML 與 CSV，支援分隔符與 UTF-8 BOM 匯出。
- [文字差異比對](https://xingzuoshe.cn/zh-hant/development/text-diff.md): 在瀏覽器本機逐行與行內比對兩段文字或程式碼，支援並排/統一檢視與複製 Unified Diff 補丁。
