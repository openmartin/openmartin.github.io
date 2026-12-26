---
title: "隨機轉盤抽籤與分組"
description: "零相依採用 crypto.getRandomValues 密碼學隨機數的轉盤抽獎與名單分組工具。"
url: "https://xingzuoshe.cn/zh-hant/office/random-picker/"
lang: "zh-Hant"
category: "辦公"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 隨機轉盤抽籤與分組

> 零相依採用 crypto.getRandomValues 密碼學隨機數的轉盤抽獎與名單分組工具。

- **線上使用**: https://xingzuoshe.cn/zh-hant/office/random-picker/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 每行輸入一項候選（最多 60 項）。
2. 點擊轉動轉盤抽選。
3. 或設定組數隨機分組。

## 下載與限制

零外部相依。

## 功能

| 模式 | 隨機源 | 上限 |
| --- | --- | --- |
| 轉盤抽籤 | crypto.getRandomValues | 最多 60 項 |
| 隨機分組 | Fisher-Yates | 2–20 組 |

## 常見問題

### 這個隨機抽籤轉盤真的公平隨機嗎？

是的。每次旋轉抽籤與隨機分組皆採用瀏覽器加密等級隨機來源 Web Crypto API（crypto.getRandomValues），完全無偏差。

### 轉盤最多可以加入幾個名單或選項？

最多支援輸入 60 筆項目（每行一筆），可旋轉轉盤抽出結果，也能一鍵平均隨機分組。

### 輸入的名單會被儲存或傳送到伺服器嗎？

不會。免登入、零外部依賴，所有名單僅保留在本機瀏覽器記憶體中。

## 相關工具

- [亂數產生器、擲骰子與擲硬幣](https://xingzuoshe.cn/zh-hant/office/random-generator.md): 採用瀏覽器 Web Crypto 加密亂數產生不重複隨機數、批量抽號、多面跑團骰子（D4–D100）與公平擲硬幣統計，零依賴本機運行。
- [番茄鐘專注計時器](https://xingzuoshe.cn/zh-hant/office/pomodoro-timer.md): 零依賴本機番茄工作法計時器，支援專注/短休/長休自動循環、分頁即時倒數、今日專注清單、統計紀錄、自訂提示音與網頁全螢幕。
- [AA 聚餐與旅行分帳結算器](https://xingzuoshe.cn/zh-hant/office/expense-splitter.md): 零相依記錄多人墊付與分攤成員，精確到分求解最少轉帳次數方案，支援 CSV 與 JSON 草稿。
