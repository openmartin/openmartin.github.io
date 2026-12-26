---
title: "隱藏字元檢測與清理"
description: "零相依檢測並高亮零寬空格、BOM、不換行空格與雙向控制符，一鍵清理與正規化。"
url: "https://xingzuoshe.cn/zh-hant/development/invisible-chars/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 隱藏字元檢測與清理

> 零相依檢測並高亮零寬空格、BOM、不換行空格與雙向控制符，一鍵清理與正規化。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/invisible-chars/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 貼上文字或載入範例。
2. 檢視高亮的 Unicode 碼點徽章與數量。
3. 清理或複製正規化文字。

## 下載與限制

零外部相依。

## 常見隱藏字元

| 碼點 | 名稱 | 影響 |
| --- | --- | --- |
| U+200B / U+FEFF | ZWSP / BOM | 導致字串比對失敗或解析錯誤 |
| U+00A0 / U+202E | NBSP / RLO | 排版異常或顯示欺騙 |

## 常見問題

### 複製的程式碼無法執行？

常見於混入零寬空格、BOM 或彎引號。

### 會影響中文或 Emoji 嗎？

不會，僅移除指定控制字元。

### 離線可用嗎？

可以，零外部相依。

## 相關工具

- [文字差異比對](https://xingzuoshe.cn/zh-hant/development/text-diff.md): 在瀏覽器本機逐行與行內比對兩段文字或程式碼，支援並排/統一檢視與複製 Unified Diff 補丁。
- [正規表示式測試器](https://xingzuoshe.cn/zh-hant/development/regex-tester.md): 即時高亮度比對正規表示式、檢視擷取群組、取代預覽並內建常用範本。
- [文字批次處理](https://xingzuoshe.cn/zh-hant/office/text-utilities.md): 零依賴於本機完成文字去重、排序、反轉、去空行、前後綴包裹與命名風格轉換（camel/snake/kebab）。
