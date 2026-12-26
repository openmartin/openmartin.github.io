---
title: "Base64 編解碼與檔案 Data URI"
description: "零依賴於瀏覽器本機即時進行 UTF-8 文字 Base64 / URL-Safe 編解碼，支援拖曳任意檔案產生 Data URI。"
url: "https://xingzuoshe.cn/zh-hant/development/encode-hash/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Base64 編解碼與檔案 Data URI

> 零依賴於瀏覽器本機即時進行 UTF-8 文字 Base64 / URL-Safe 編解碼，支援拖曳任意檔案產生 Data URI。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/encode-hash/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇編碼或解碼，按需勾選 URL-Safe (- / _)，輸入文字即時轉換。
2. 點擊互換可快速反向驗證。
3. 拖入 10 MB 以內檔案即可一鍵產生 Data URI。

## 下載與限制

零外部下載，全程本機運算。

## 功能總覽

| 分頁 | 技術 | 隱私 |
| --- | --- | --- |
| Base64 | UTF-8 與 Data URI | 本地 |
| JWT | 解碼與過期檢查 | 絕不上傳 |
| SHA | Web Crypto API | 文字與檔案 |

## 常見問題

### 如何線上進行 Base64 編碼與解碼？

選擇「編碼」或「解碼」，貼上 UTF-8 文字或 Base64 字串即可即時轉換，並支援 URL-Safe（- / _）模式；解碼時會自動移除 data:...;base64, 前綴。

### 可以把本機圖片或檔案轉成 Base64 Data URI 嗎？

可以。拖放或選擇不超過 10 MB 的任意本機檔案，即可在瀏覽器本機一鍵產生可直接貼上的完整 Data URI。

### 輸入的文字或檔案會上傳到伺服器嗎？

不會。零外部依賴，所有 UTF-8 Base64 編解碼與檔案轉換均在本機瀏覽器記憶體中完成。

## 相關工具

- [URL 編解碼與參數解析器](https://xingzuoshe.cn/zh-hant/development/url-encoder.md): 零依賴即時進行 URL 百分號編碼與解碼，自動拆解展示 Query 查詢參數鍵值表。
- [JWT 權杖解析器](https://xingzuoshe.cn/zh-hant/development/jwt-decoder.md): 零依賴於本機解碼 JWT，三段彩色標示 Header、Payload、簽章與過期狀態，權杖絕不上傳。
- [SHA / 檔案雜湊校驗器](https://xingzuoshe.cn/zh-hant/development/hash-generator.md): 零依賴以 Web Crypto API 同時計算文字或本機檔案的 SHA-256/512/384/1 摘要並自動比對期望值。
