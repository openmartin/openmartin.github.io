---
title: "Unix 時間戳記與日期計算"
description: "零依賴線上進行 Unix 秒/毫秒時間戳記與多時區、ISO 8601 互轉，以及 ISO 週數與工作日差計算。"
url: "https://xingzuoshe.cn/zh-hant/development/timestamp-cron/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Unix 時間戳記與日期計算

> 零依賴線上進行 Unix 秒/毫秒時間戳記與多時區、ISO 8601 互轉，以及 ISO 週數與工作日差計算。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/timestamp-cron/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 檢視即時 Unix 秒/毫秒或輸入時間戳記同步轉換多時區。
2. 於右側選擇日期時間反查 Unix 秒、毫秒與 ISO 8601。
3. 切換至 ISO 週數與日期差計算第幾週與工作日數。

## 下載與限制

零外部下載，自動辨識秒與毫秒時間戳記。

## Cron 欄位範圍

| 欄位 | 範圍 | 符號 |
| --- | --- | --- |
| 分 | 0–59 | * / , - |
| 時 | 0–23 | * / , - |
| 日 / 月 | 1–31 / 1–12 | * / , - |

## 常見問題

### 如何區分秒與毫秒？

系統依數值自動辨識。

### ISO 週數規則？

依 ISO 8601 週一為起始。

### 支援 6 位 Cron 嗎？

目前僅支援標準 5 位。

## 相關工具

- [Cron 運算式解析與產生器](https://xingzuoshe.cn/zh-hant/development/cron-parser.md): 零依賴解析與驗證標準 5 位 Cron（分 時 日 月 週），附欄位語法速查、常用預設與未來 10 次觸發預覽。
- [JWT 權杖解析器](https://xingzuoshe.cn/zh-hant/development/jwt-decoder.md): 零依賴於本機解碼 JWT，三段彩色標示 Header、Payload、簽章與過期狀態，權杖絕不上傳。
- [單位與 CSS 換算器](https://xingzuoshe.cn/zh-hant/office/unit-converter.md): 零依賴換算長度、重量、溫度、面積、速度、SI/IEC 儲存容量全單位矩陣與 CSS px ↔ rem / vw。
