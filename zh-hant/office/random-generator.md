---
title: "亂數產生器、擲骰子與擲硬幣"
description: "採用瀏覽器 Web Crypto 加密亂數產生不重複隨機數、批量抽號、多面跑團骰子（D4–D100）與公平擲硬幣統計，零依賴本機運行。"
url: "https://xingzuoshe.cn/zh-hant/office/random-generator/"
lang: "zh-Hant"
category: "辦公"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 亂數產生器、擲骰子與擲硬幣

> 採用瀏覽器 Web Crypto 加密亂數產生不重複隨機數、批量抽號、多面跑團骰子（D4–D100）與公平擲硬幣統計，零依賴本機運行。

- **線上使用**: https://xingzuoshe.cn/zh-hant/office/random-generator/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 在「隨機數產生」設定最小值、最大值與個數，勾選不重複或遞增排序後產生並一鍵複製。
2. 切換至「擲骰子」選擇 D4–D100、骰子數量與加減修正值，檢視每顆點數、總和與歷史紀錄。
3. 切換至「擲硬幣」單次或批量擲出 1–100 枚硬幣，自動統計正面/反面次數與比例。

## 下載與限制

零外部依賴，全部結果皆透過瀏覽器原生 crypto.getRandomValues 搭配拒絕採樣產生，消除取餘偏差。

## 三種隨機工具與公平性機制

| 功能模組 | 支援參數 | 隨機演算法保障 |
| --- | --- | --- |
| 隨機數產生 | 任意整數範圍、批量 1–1000 個、不重複與遞增排序 | Web Crypto API 搭配拒絕採樣消除取餘偏差 |
| 多面擲骰子 | D4 / D6 / D8 / D10 / D12 / D20 / D100、1–50 顆與 ±修正值 | 每顆骰子獨立密碼學採樣並保留歷史紀錄 |
| 公平擲硬幣 | 單次或批量 1–100 枚硬幣，即時統計正反面次數與比例 | 50/50 獨立均勻分布，適合機率教學與決策 |

## 常見問題

### 為何改用 Web Crypto API 而不是 Math.random()？

crypto.getRandomValues() 使用作業系統密碼學亂數源，搭配拒絕採樣可彻底消除大範圍取餘數造成的機率偏差，確保抽籤與擲骰公平無偏。

### 勾選「不重複」時最多能產生幾個數字？

不可超過「最大值 - 最小值 + 1」。若超出區間容量，工具會立即提示並防止重複。

### 跑團常用的 2d20+5 或 4d6 怎麼設定？

切換至「擲骰子」，點選 D20 或 D6、設定骰子數量並輸入修正值（如 +5），點擊擲骰子即可同時檢視單顆點數、基礎和與修正後總和。

## 相關工具

- [隨機轉盤抽籤與分組](https://xingzuoshe.cn/zh-hant/office/random-picker.md): 零相依採用 crypto.getRandomValues 密碼學隨機數的轉盤抽獎與名單分組工具。
- [強密碼產生器](https://xingzuoshe.cn/zh-hant/development/password-uuid.md): 零依賴以瀏覽器加密亂數批次產生高熵強密碼，可調長度、字元集與排除易混字元並即時評估強度。
- [UUID 與 NanoID 產生器](https://xingzuoshe.cn/zh-hant/development/uuid-generator.md): 零依賴以加密亂數批次產生 UUID v4、RFC 9562 時序 UUID v7 與 NanoID，支援大寫、去連字號與下載 .txt。
