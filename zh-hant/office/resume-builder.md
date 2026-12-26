---
title: "本機履歷表產生器（ATS / 日式履歷書）"
description: "零上傳瀏覽器本機履歷製作工具：提供現代 ATS、經典極簡與日本 JIS 履歷書 3 套版型，支援即時 A4 預覽、大頭照上傳、自動儲存、JSON 備份與乾淨列印 PDF。"
url: "https://xingzuoshe.cn/zh-hant/office/resume-builder/"
lang: "zh-Hant"
category: "辦公"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 本機履歷表產生器（ATS / 日式履歷書）

> 零上傳瀏覽器本機履歷製作工具：提供現代 ATS、經典極簡與日本 JIS 履歷書 3 套版型，支援即時 A4 預覽、大頭照上傳、自動儲存、JSON 備份與乾淨列印 PDF。

- **線上使用**: https://xingzuoshe.cn/zh-hant/office/resume-builder/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇「現代 ATS」「經典極簡」或「日本 JIS 履歷書」版型，於左側表單填寫基本資料、自傳摘要、工作經歷、學歷、技能證照並可上傳照片。
2. 右側即時同步渲染 A4 排版，所有編輯自動儲存在本機瀏覽器，亦可匯出/匯入 JSON 備份。
3. 確認無誤後點擊「列印 / 匯出 PDF」，於列印視窗選擇「另存為 PDF」並關閉頁首頁尾即可輸出清晰向量 PDF。

## 下載與限制

零外部依賴，個人履歷與照片僅儲存於本機 localStorage 絕不上傳。匯出 PDF 仰賴瀏覽器原生列印功能（@media print）。

## 三套內建履歷與履歷書版型對比

| 版型風格 | 排版特色 | 適用求職場景 |
| --- | --- | --- |
| 現代 ATS（推薦） | 清晰單欄層級、標準標題與高可讀性無襯線字體 | 科技業、外商與支援 ATS 自動解析之求職平台 |
| 經典極簡 | 襯線標題搭配俐落細線 | 金融、顧問、學術申請與傳統大型企業 |
| 日本 JIS 履歷書（履歴書） | 表格式姓名/照片/學歷・職歷/證照/志望動機架構 | 日商求職、打工度假與赴日實習投遞 |

## 常見問題

### 為何匯出 PDF 使用瀏覽器列印？版面會跑掉嗎？

頁面內建專用 A4 @media print 列印樣式，列印時會自動隱藏編輯器與導覽列，只輸出清晰向量 A4 履歷（文字可選取、利於 ATS 解析）。於列印視窗選擇「另存為 PDF」並取消「頁首與頁尾」即可。

### 個人電話、信箱、大頭照與經歷資料安全嗎？

完全安全。零後端免註冊，所有履歷內容與照片僅儲存於本機瀏覽器 localStorage，並可隨時匯出 JSON 備份多份版本。

### 如何將履歷精準控制在一頁 A4？

編輯時可於右側即時檢視 A4 高度並精簡條目，若些微超出，亦可於瀏覽器列印設定中將縮放微調至約 95%。

## 相關工具

- [發票與報價單產生器](https://xingzuoshe.cn/zh-hant/office/invoice-generator.md): 零相依製作發票/收據/報價單，自動計算稅額折扣，支援 JSON 草稿與列印 PDF。
- [PDF 批註、填表與塗黑遮蔽](https://xingzuoshe.cn/zh-hant/pdf/pdf-editor.md): 在瀏覽器本機為 PDF 新增文字填表、螢光標記、自由畫筆、勾叉符號與黑色/白色塗黑遮蔽，並支援點陣化永久去識別化匯出，檔案絕不上傳。
- [Markdown 即時預覽與匯出](https://xingzuoshe.cn/zh-hant/development/markdown-preview.md): 分欄即時預覽 Markdown，經 DOMPurify 淨化，支援匯出 HTML/.md 與列印 PDF。
