---
title: "文字差異比對"
description: "在瀏覽器本機逐行與行內比對兩段文字或程式碼，支援並排/統一檢視與複製 Unified Diff 補丁。"
url: "https://xingzuoshe.cn/zh-hant/development/text-diff/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 文字差異比對

> 在瀏覽器本機逐行與行內比對兩段文字或程式碼，支援並排/統一檢視與複製 Unified Diff 補丁。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/text-diff/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 在左側貼上原始文字、右側貼上修改後文字，或填入範例。
2. 點選開始比對，依需求切換檢視模式、忽略空白或忽略大小寫。
3. 檢視新增與刪除行數統計，並可一鍵複製 Unified Diff 補丁。

## 下載與限制

零外部下載，完全於瀏覽器記憶體計算；超長行會自動切換整行標示以維持流暢。

## 比對檢視與選項說明

| 功能 / 選項 | 效果說明 | 常見用途 |
| --- | --- | --- |
| 並排檢視 | 左右對照並標示行內增刪詞段 | 寬螢幕校對設定檔、合約與程式碼修改 |
| 統一檢視 | 單欄 +/- 經典格式 | 手機端檢視差異與記錄檔 |
| 忽略空白 / 大小寫 | 忽略多餘空白或字母大小寫差異 | 排除縮排或格式調整雜訊 |
| 複製 Unified Diff | 產生標準 --- / +++ / @@ 補丁文字 | 貼至 Issue、審查紀錄或交接文件 |

## 常見問題

### 輸入的文字或程式碼會上傳到伺服器嗎？

不會。完全使用原生 JavaScript 於瀏覽器記憶體即時比對，零網路請求。

### 支援中文與行內局部高亮嗎？

支援。並排檢視會對修改行進行詞級 Myers Diff，精準標出變更處。

### 貼上 HTML 或腳本程式碼安全嗎？

安全。所有內容皆以 textContent 安全呈現，絕不執行輸入內容。

## 相關工具

- [JSON 格式化](https://xingzuoshe.cn/zh-hant/development/json-formatter.md): 校驗、格式化或壓縮 JSON 資料。
- [隱藏字元檢測與清理](https://xingzuoshe.cn/zh-hant/development/invisible-chars.md): 零相依檢測並高亮零寬空格、BOM、不換行空格與雙向控制符，一鍵清理與正規化。
- [正規表示式測試器](https://xingzuoshe.cn/zh-hant/development/regex-tester.md): 即時高亮度比對正規表示式、檢視擷取群組、取代預覽並內建常用範本。
