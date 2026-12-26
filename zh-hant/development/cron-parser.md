---
title: "Cron 運算式解析與產生器"
description: "零依賴解析與驗證標準 5 位 Cron（分 時 日 月 週），附欄位語法速查、常用預設與未來 10 次觸發預覽。"
url: "https://xingzuoshe.cn/zh-hant/development/cron-parser/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Cron 運算式解析與產生器

> 零依賴解析與驗證標準 5 位 Cron（分 時 日 月 週），附欄位語法速查、常用預設與未來 10 次觸發預覽。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/cron-parser/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 輸入 5 位 Cron 或點選常用預設。
2. 點擊分/時/日/月/週卡片檢視語法範圍。
3. 確認未來 10 次執行時間並複製。

## 下載與限制

零外部下載，支援標準 5 位 Cron 語法。

## 5 位 Cron 欄位速查

| 位置 | 欄位 | 允許範圍 |
| --- | --- | --- |
| 第 1–2 位 | 分 / 時 | 0–59 / 0–23（支援 * , - /） |
| 第 3–4 位 | 日 / 月 | 1–31 / 1–12 |
| 第 5 位 | 星期 | 0–6（0/7 週日，1–5 工作日） |

## 常見問題

### 預覽時間是哪個時區？

依瀏覽器本機時區計算接下來 10 次觸發時間。

### 支援步進與範圍語法嗎？

支援 *、,、- 與 /（如 */5）。

### 支援 6 位秒級 Cron 嗎？

遵循標準 5 位 Unix crontab 語法。

## 相關工具

- [Unix 時間戳記與日期計算](https://xingzuoshe.cn/zh-hant/development/timestamp-cron.md): 零依賴線上進行 Unix 秒/毫秒時間戳記與多時區、ISO 8601 互轉，以及 ISO 週數與工作日差計算。
- [正規表示式測試器](https://xingzuoshe.cn/zh-hant/development/regex-tester.md): 即時高亮度比對正規表示式、檢視擷取群組、取代預覽並內建常用範本。
- [Linux chmod 權限計算機](https://xingzuoshe.cn/zh-hant/development/chmod-calculator.md): 零依賴視覺化勾選 R/W/X 權限，雙向換算八進位數字（755/644）與符號權限並一鍵複製 chmod 指令。
