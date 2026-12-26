---
title: "URL 編解碼與參數解析器"
description: "零依賴即時進行 URL 百分號編碼與解碼，自動拆解展示 Query 查詢參數鍵值表。"
url: "https://xingzuoshe.cn/zh-hant/development/url-encoder/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# URL 編解碼與參數解析器

> 零依賴即時進行 URL 百分號編碼與解碼，自動拆解展示 Query 查詢參數鍵值表。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/url-encoder/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇編碼或解碼並貼上 URL 或查詢字串。
2. 檢視輸出與下方自動解析的 Query 參數表。
3. 可互換驗證或一鍵複製。

## 下載與限制

零外部下載，全程本機執行。

## 常見 URL 編碼字元對照

| 原字元 | 編碼結果 | 說明 |
| --- | --- | --- |
| 空格 | %20 / + | 查詢參數常用 + 或 %20 |
| 中文 UTF-8 | %E6%98%9F... | 每位元組轉為 %XX |
| & / = / ? | %26 / %3D / %3F | 避免破壞分隔符號 |

## 常見問題

### 會自動解析 Query 參數嗎？

會，下方表格會列出所有鍵值對。

### 解碼時 + 會轉成空格嗎？

會，相容表單編碼規範。

### 網址會上傳伺服器嗎？

不會，全程於本機瀏覽器執行。

## 相關工具

- [Base64 編解碼與檔案 Data URI](https://xingzuoshe.cn/zh-hant/development/encode-hash.md): 零依賴於瀏覽器本機即時進行 UTF-8 文字 Base64 / URL-Safe 編解碼，支援拖曳任意檔案產生 Data URI。
- [cURL 轉程式碼](https://xingzuoshe.cn/zh-hant/development/curl-converter.md): 零相依解析 cURL 指令，產生 JavaScript fetch、Python requests、Go net/http 與 Java HttpClient。
- [JWT 權杖解析器](https://xingzuoshe.cn/zh-hant/development/jwt-decoder.md): 零依賴於本機解碼 JWT，三段彩色標示 Header、Payload、簽章與過期狀態，權杖絕不上傳。
