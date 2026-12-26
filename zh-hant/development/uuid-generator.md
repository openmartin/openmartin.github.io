---
title: "UUID 與 NanoID 產生器"
description: "零依賴以加密亂數批次產生 UUID v4、RFC 9562 時序 UUID v7 與 NanoID，支援大寫、去連字號與下載 .txt。"
url: "https://xingzuoshe.cn/zh-hant/development/uuid-generator/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# UUID 與 NanoID 產生器

> 零依賴以加密亂數批次產生 UUID v4、RFC 9562 時序 UUID v7 與 NanoID，支援大寫、去連字號與下載 .txt。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/uuid-generator/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇 UUID v4、UUID v7 或 NanoID。
2. 設定數量（1–50）、大寫或去除連字號。
3. 單條複製、全部複製或下載 .txt。

## 下載與限制

零外部下載，完全本機產生。

## UUID v4 / v7 / NanoID 比較

| 格式 | 特性 | 適用情境 |
| --- | --- | --- |
| UUID v4 | 122 位純隨機 | 通用分散式 ID |
| UUID v7 (RFC 9562) | 毫秒時間戳＋隨機 | 資料庫主鍵（索引更佳） |
| NanoID | 21 字元 URL 安全 | 短網址與緊湊 ID |

## 常見問題

### UUID v7 比 v4 好在哪？

依時間排序，寫入資料庫 B-Tree 索引可減少頁分裂。

### 亂數安全嗎？

全程採用 crypto.getRandomValues 本機產生。

### 可去除連字號或匯出嗎？

可以，勾選選項或點擊下載 .txt。

## 相關工具

- [強密碼產生器](https://xingzuoshe.cn/zh-hant/development/password-uuid.md): 零依賴以瀏覽器加密亂數批次產生高熵強密碼，可調長度、字元集與排除易混字元並即時評估強度。
- [Base64 編解碼與檔案 Data URI](https://xingzuoshe.cn/zh-hant/development/encode-hash.md): 零依賴於瀏覽器本機即時進行 UTF-8 文字 Base64 / URL-Safe 編解碼，支援拖曳任意檔案產生 Data URI。
- [SHA / 檔案雜湊校驗器](https://xingzuoshe.cn/zh-hant/development/hash-generator.md): 零依賴以 Web Crypto API 同時計算文字或本機檔案的 SHA-256/512/384/1 摘要並自動比對期望值。
