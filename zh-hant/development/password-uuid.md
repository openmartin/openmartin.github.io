---
title: "強密碼產生器"
description: "零依賴以瀏覽器加密亂數批次產生高熵強密碼，可調長度、字元集與排除易混字元並即時評估強度。"
url: "https://xingzuoshe.cn/zh-hant/development/password-uuid/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 強密碼產生器

> 零依賴以瀏覽器加密亂數批次產生高熵強密碼，可調長度、字元集與排除易混字元並即時評估強度。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/password-uuid/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 調整密碼長度（8–64）並勾選字元集與排除易混字元。
2. 檢視即時熵值（bits）與強度進度條。
3. 點擊單條複製或複製全部。

## 下載與限制

零外部下載，使用 crypto.getRandomValues 且不留存紀錄。

## 規格比較

| 類型 | 特色 | 用途 |
| --- | --- | --- |
| 強密碼 | 熵值與強度評估 | 帳號密碼 |
| UUID v4 | 隨機唯一值 | 通用 ID |
| UUID v7 | 時間序遞增 | 資料庫主鍵 |
| NanoID | URL 安全短字串 | 短網址 |

## 常見問題

### 為何排除 0O1lI？

避免人工抄寫看錯。

### v7 與 v4 差別？

v7 前綴含毫秒時間戳記，更利於索引。

### 會記錄密碼嗎？

絕不會。

## 相關工具

- [UUID 與 NanoID 產生器](https://xingzuoshe.cn/zh-hant/development/uuid-generator.md): 零依賴以加密亂數批次產生 UUID v4、RFC 9562 時序 UUID v7 與 NanoID，支援大寫、去連字號與下載 .txt。
- [SHA / 檔案雜湊校驗器](https://xingzuoshe.cn/zh-hant/development/hash-generator.md): 零依賴以 Web Crypto API 同時計算文字或本機檔案的 SHA-256/512/384/1 摘要並自動比對期望值。
- [隨機轉盤抽籤與分組](https://xingzuoshe.cn/zh-hant/office/random-picker.md): 零相依採用 crypto.getRandomValues 密碼學隨機數的轉盤抽獎與名單分組工具。
