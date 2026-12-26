---
title: "正規表示式測試器"
description: "即時高亮度比對正規表示式、檢視擷取群組、取代預覽並內建常用範本。"
url: "https://xingzuoshe.cn/zh-hant/development/regex-tester/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 正規表示式測試器

> 即時高亮度比對正規表示式、檢視擷取群組、取代預覽並內建常用範本。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/regex-tester/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 輸入正規表示式或選擇預設範本。
2. 貼上測試文字檢視符合結果。
3. 輸入取代範本並複製結果。

## 下載與限制

零外部下載，最多顯示 2000 筆結果。

## 常用旗標

| 旗標 | 意義 | 用途 |
| --- | --- | --- |
| g | 全域比對 | 找出所有符合項 |
| i | 忽略大小寫 | 信箱與標籤 |
| m | 多行模式 | ^/$ 符合每行首尾 |

## 常見問題

### 資料會上傳嗎？

不會，純原生 RegExp 本地執行。

### 內建範本？

包含信箱、URL、IPv4、日期與 Markdown 程式碼區塊。

### 為何限制 2000 筆？

防止頁面卡頓。

## 相關工具

- [文字差異比對](https://xingzuoshe.cn/zh-hant/development/text-diff.md): 在瀏覽器本機逐行與行內比對兩段文字或程式碼，支援並排/統一檢視與複製 Unified Diff 補丁。
- [隱藏字元檢測與清理](https://xingzuoshe.cn/zh-hant/development/invisible-chars.md): 零相依檢測並高亮零寬空格、BOM、不換行空格與雙向控制符，一鍵清理與正規化。
- [文字批次處理](https://xingzuoshe.cn/zh-hant/office/text-utilities.md): 零依賴於本機完成文字去重、排序、反轉、去空行、前後綴包裹與命名風格轉換（camel/snake/kebab）。
