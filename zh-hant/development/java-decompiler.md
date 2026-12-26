---
title: "Java 反編譯器"
description: "在瀏覽器本機反編譯 Java .class 與 JAR / WAR 檔案，可切換 CFR 與 Vineflower 引擎，依套件瀏覽類別、高亮度檢視原始碼並匯出全部 .java 原始碼 ZIP，檔案不上傳伺服器。"
url: "https://xingzuoshe.cn/zh-hant/development/java-decompiler/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Java 反編譯器

> 在瀏覽器本機反編譯 Java .class 與 JAR / WAR 檔案，可切換 CFR 與 Vineflower 引擎，依套件瀏覽類別、高亮度檢視原始碼並匯出全部 .java 原始碼 ZIP，檔案不上傳伺服器。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/java-decompiler/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 拖曳或選擇一個或多個 .class、JAR、WAR、EAR 或 ZIP 檔案（總計不超過 200 MB），也可點擊「試用範例」體驗。
2. 在左側依套件瀏覽或搜尋類別名稱，點擊任意類別即可檢視帶語法高亮度與行號的 Java 原始碼及位元組碼版本。
3. 可隨時切換 CFR 0.152 與 Vineflower 1.12 引擎對照輸出，並複製原始碼、下載單一 .java 或一鍵匯出全部原始碼 ZIP。

## 下載與限制

首次反編譯會按需從 jsDelivr 下載 CFR（約 3.1–6.4 MB）或 Vineflower（約 3.8–4.3 MB）與 fflate 解壓元件，之後重複使用瀏覽器快取。不會自動展開巢狀於 JAR/WAR 內部的相依 JAR；混淆或缺少除錯符號的類別會保留合成名稱與結構。

## 內建反編譯引擎比較

| 引擎 | 特色 | 適用情境 |
| --- | --- | --- |
| CFR 0.152 | 相容性廣，支援經典 Java 8 到現代語法，對複雜控制流程容錯穩健 | 日常檢視第三方 JAR、快速排查舊版或混合版本位元組碼 |
| Vineflower 1.12 | 基於 Fernflower 深度演進，對 record、switch 運算式、泛型與 Lambda 還原更貼近手寫風格 | 閱讀現代 Java 17/21 程式碼、對照結構更清晰的可讀原始碼 |

## 常見問題

### 上傳的 .class 和 JAR 檔案會傳送到伺服器嗎？

不會。壓縮檔解壓、類別標頭解析與 CFR / Vineflower 反編譯全部在瀏覽器 Web Worker 中本機完成，檔案不會離開你的裝置。

### 支援 Spring Boot Fat JAR 或 WAR 封裝嗎？

支援直接擷取其中的頂層類別以及 BOOT-INF/classes、WEB-INF/classes 下的業務 .class 檔案。基於效能考量，不會自動遞迴展開巢狀的相依 JAR，如需檢視特定相依 JAR 可先解壓後單獨開啟。

### 為什麼內部類別（Outer$Inner.class）沒有單獨顯示在左側清單？

當外部類別同時存在時，反編譯器會自動將巢狀類別與匿名類別合併還原至外部類別原始碼中；如果僅單獨上傳某個內部類別 .class，它仍會顯示在清單中並可單獨反編譯。

### 如果某個類別反編譯結果不理想或報錯怎麼辦？

可以直接在頂部下拉選單將引擎從 CFR 0.152 切換為 Vineflower 1.12（或反向切換），兩者對語法糖與例外處理表的還原策略不同，經常能夠互補。

## 相關工具

- [壓縮檔解壓與打包](https://xingzuoshe.cn/zh-hant/office/archive-tool.md): 本機檢視、逐檔解壓 ZIP / TAR / TAR.GZ，並打包多檔匯出 ZIP 或 TAR。
- [JSON 轉程式碼型別](https://xingzuoshe.cn/zh-hant/development/json-to-types.md): 零依賴將 JSON 一鍵產生 TypeScript、Zod Schema、JSON Schema、Go struct、Rust Serde、Python Pydantic 與 Java class。
- [文字差異比對](https://xingzuoshe.cn/zh-hant/development/text-diff.md): 在瀏覽器本機逐行與行內比對兩段文字或程式碼，支援並排/統一檢視與複製 Unified Diff 補丁。
