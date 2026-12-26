---
title: "AA 聚餐與旅行分帳結算器"
description: "零相依記錄多人墊付與分攤成員，精確到分求解最少轉帳次數方案，支援 CSV 與 JSON 草稿。"
url: "https://xingzuoshe.cn/zh-hant/office/expense-splitter/"
lang: "zh-Hant"
category: "辦公"
price: "Free"
privacy: "Browser-local, zero upload"
---

# AA 聚餐與旅行分帳結算器

> 零相依記錄多人墊付與分攤成員，精確到分求解最少轉帳次數方案，支援 CSV 與 JSON 草稿。

- **線上使用**: https://xingzuoshe.cn/zh-hant/office/expense-splitter/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇幣別並新增成員。
2. 記錄每筆消費、墊付人與分攤對象。
3. 複製結算方案或匯出 CSV/JSON。

## 下載與限制

零外部相依，整數分精確平衡尾差。

## 演算法

| 特性 | 說明 | 效果 |
| --- | --- | --- |
| 整數分計算 | 避免浮點誤差 | 淨額總和為 0 |
| 最少轉帳 | 貪婪配對最大差額 | 減少轉帳次數 |

## 常見問題

### 有人沒參加某筆消費？

新增時取消勾選即可。

### 可存檔下次編輯？

可匯出/匯入本機 JSON 草稿。

### 支援幣別？

¥/$/€/£/R$。

## 相關工具

- [發票與報價單產生器](https://xingzuoshe.cn/zh-hant/office/invoice-generator.md): 零相依製作發票/收據/報價單，自動計算稅額折扣，支援 JSON 草稿與列印 PDF。
- [房貸計算機](https://xingzuoshe.cn/zh-hant/office/loan-interest.md): 零依賴計算本息均攤與本金均攤月付金、總利息差額對比、圓環與年度長條圖及完整還款明細 CSV 匯出。
- [隨機轉盤抽籤與分組](https://xingzuoshe.cn/zh-hant/office/random-picker.md): 零相依採用 crypto.getRandomValues 密碼學隨機數的轉盤抽獎與名單分組工具。
