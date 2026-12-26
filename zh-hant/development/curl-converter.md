---
title: "cURL 轉程式碼"
description: "零相依解析 cURL 指令，產生 JavaScript fetch、Python requests、Go net/http 與 Java HttpClient。"
url: "https://xingzuoshe.cn/zh-hant/development/curl-converter/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# cURL 轉程式碼

> 零相依解析 cURL 指令，產生 JavaScript fetch、Python requests、Go net/http 與 Java HttpClient。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/curl-converter/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 貼上單行或多行 cURL 指令。
2. 選擇目標語言。
3. 複製產生的程式碼。

## 下載與限制

零外部相依（支援 -X/-H/-d/-u/--url）。

## 目標語言

| 語言 | API | 適用 |
| --- | --- | --- |
| JS / Python | fetch / requests | 腳本與原型測試 |
| Go / Java | net/http / HttpClient | 後端服務 |

## 常見問題

### 支援多行 cURL 嗎？

支援，自動合併 \ 續行。

### 支援 -u Basic Auth 嗎？

支援，自動轉換。

### 金鑰會上傳嗎？

不會，完全於本機解析。

## 相關工具

- [JSON 格式化](https://xingzuoshe.cn/zh-hant/development/json-formatter.md): 校驗、格式化或壓縮 JSON 資料。
- [Base64 編解碼與檔案 Data URI](https://xingzuoshe.cn/zh-hant/development/encode-hash.md): 零依賴於瀏覽器本機即時進行 UTF-8 文字 Base64 / URL-Safe 編解碼，支援拖曳任意檔案產生 Data URI。
- [.gitignore 產生器](https://xingzuoshe.cn/zh-hant/development/gitignore-generator.md): 零相依組合 22 套語言、框架、IDE 與系統範本，自動去除重複規則並支援自訂行匯出 .gitignore。
