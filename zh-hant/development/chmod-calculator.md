---
title: "Linux chmod 權限計算機"
description: "零依賴視覺化勾選 R/W/X 權限，雙向換算八進位數字（755/644）與符號權限並一鍵複製 chmod 指令。"
url: "https://xingzuoshe.cn/zh-hant/development/chmod-calculator/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Linux chmod 權限計算機

> 零依賴視覺化勾選 R/W/X 權限，雙向換算八進位數字（755/644）與符號權限並一鍵複製 chmod 指令。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/chmod-calculator/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 勾選 R/W/X 或直接輸入八進位數字，也可點選預設。
2. 即時檢視符號權限與完整指令。
3. 一鍵複製指令至終端執行。

## 下載與限制

零外部下載，涵蓋標準 000–777 權限。

## Linux 常見 chmod 權限速查

| 八進位 | 符號 | 用途 |
| --- | --- | --- |
| 755 | rwxr-xr-x | 目錄與可執行腳本 |
| 644 | rw-r--r-- | 一般設定與靜態檔 |
| 600 / 400 | rw------- / r-------- | SSH 私鑰與憑證 |

## 常見問題

### 755 與 644 差在哪？

755 含執行權限適合目錄與腳本，644 適合一般文件。

### 為何 SSH 私鑰需設 600？

OpenSSH 會拒絕其他使用者可讀取的私鑰。

### 輸入八進位會自動同步勾選嗎？

會，雙向即時同步。

## 相關工具

- [IPv4 CIDR 子網路計算機](https://xingzuoshe.cn/zh-hant/development/net-chmod-calc.md): 零依賴計算 IPv4 CIDR 網路位址、廣播位址、遮罩、反遮罩、可用主機範圍與二進位遮罩，點擊卡片即複製。
- [.gitignore 產生器](https://xingzuoshe.cn/zh-hant/development/gitignore-generator.md): 零相依組合 22 套語言、框架、IDE 與系統範本，自動去除重複規則並支援自訂行匯出 .gitignore。
- [任意進位轉換器](https://xingzuoshe.cn/zh-hant/office/base-converter.md): 零依賴以 BigInt 精確支援 2 至 36 進位任意大整數互轉，即時同步顯示 BIN/OCT/DEC/HEX/BASE32/BASE36。
