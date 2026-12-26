---
title: "SHA / 檔案雜湊校驗器"
description: "零依賴以 Web Crypto API 同時計算文字或本機檔案的 SHA-256/512/384/1 摘要並自動比對期望值。"
url: "https://xingzuoshe.cn/zh-hant/development/hash-generator/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# SHA / 檔案雜湊校驗器

> 零依賴以 Web Crypto API 同時計算文字或本機檔案的 SHA-256/512/384/1 摘要並自動比對期望值。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/hash-generator/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 輸入文字或拖曳本機檔案同時產生 4 種 SHA 摘要。
2. 按需勾選大寫並一鍵複製任一摘要。
3. 於底部貼上期望雜湊值自動比對是否相符。

## 下載與限制

零外部下載，檔案絕不上傳。

## 四種 SHA 雜湊演算法比較

| 演算法 | 長度 | 用途 |
| --- | --- | --- |
| SHA-256 | 64 字元 | 軟體校驗與簽章主流 |
| SHA-512 / 384 | 128 / 96 字元 | 高強度完整性校驗 |
| SHA-1 | 40 字元 | 相容舊系統 |

## 常見問題

### 檔案會上傳嗎？

不會，由 Web Crypto API 本機計算。

### 如何比對官方校驗碼？

於底部貼上期望值，相符演算法會自動亮綠標示。

### 支援大寫輸出嗎？

支援，勾選上方「大寫」即時切換。

## 相關工具

- [Base64 編解碼與檔案 Data URI](https://xingzuoshe.cn/zh-hant/development/encode-hash.md): 零依賴於瀏覽器本機即時進行 UTF-8 文字 Base64 / URL-Safe 編解碼，支援拖曳任意檔案產生 Data URI。
- [強密碼產生器](https://xingzuoshe.cn/zh-hant/development/password-uuid.md): 零依賴以瀏覽器加密亂數批次產生高熵強密碼，可調長度、字元集與排除易混字元並即時評估強度。
- [JWT 權杖解析器](https://xingzuoshe.cn/zh-hant/development/jwt-decoder.md): 零依賴於本機解碼 JWT，三段彩色標示 Header、Payload、簽章與過期狀態，權杖絕不上傳。
