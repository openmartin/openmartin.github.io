---
title: "JSONPath 線上查詢器"
description: "零依賴於瀏覽器即時測試 JSONPath（$.a.b、[*]、[0]、$..key），附語法預設與匹配計數。"
url: "https://xingzuoshe.cn/zh-hant/development/jsonpath-tester/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# JSONPath 線上查詢器

> 零依賴於瀏覽器即時測試 JSONPath（$.a.b、[*]、[0]、$..key），附語法預設與匹配計數。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/jsonpath-tester/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 左側貼上 JSON，上方輸入 JSONPath 或點選預設。
2. 右側即時檢視匹配結果與筆數。
3. 一鍵複製提取結果。

## 下載與限制

零外部下載。

## 常用 JSONPath 語法速查

| 運算式 | 含義 | 範例 |
| --- | --- | --- |
| $.a.b | 屬性路徑存取 | $.user.name |
| $.items[*].id | 遍歷陣列所有項目 | $.items[*].title |
| $..price | 遞迴搜尋任意層級鍵名 | $..id |

## 常見問題

### 支援即時查詢嗎？

支援，輸入或修改後會自動更新結果與筆數。

### 為何輸出總是陣列？

依 JSONPath 標準統一以陣列回傳所有匹配項。

### JSON 會上傳嗎？

不會，全程於本機運算。

## 相關工具

- [JSON 轉程式碼型別](https://xingzuoshe.cn/zh-hant/development/json-to-types.md): 零依賴將 JSON 一鍵產生 TypeScript、Zod Schema、JSON Schema、Go struct、Rust Serde、Python Pydantic 與 Java class。
- [JSON 格式化](https://xingzuoshe.cn/zh-hant/development/json-formatter.md): 校驗、格式化或壓縮 JSON 資料。
- [XML 工具箱](https://xingzuoshe.cn/zh-hant/development/xml-tools.md): 零相依格式化/壓縮 XML、XML 轉 JSON、原生 XPath 查詢與 HTML 實體編解碼。
