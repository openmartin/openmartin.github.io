---
title: "線上選色器與配色色階產生器"
description: "零依賴選色器與配色工具：即時互轉 HEX / RGB / HSL / OKLCH / CMYK，一鍵產生 5 種配色和諧、Tailwind 50–950 色階（含 WCAG 對比標示）與 CSS 變數匯出。"
url: "https://xingzuoshe.cn/zh-hant/development/color-palette-generator/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 線上選色器與配色色階產生器

> 零依賴選色器與配色工具：即時互轉 HEX / RGB / HSL / OKLCH / CMYK，一鍵產生 5 種配色和諧、Tailwind 50–950 色階（含 WCAG 對比標示）與 CSS 變數匯出。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/color-palette-generator/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 透過選色器、色碼輸入、螢幕滴管或「隨機靈感色」選定主色，即時查看 HEX、RGB、HSL、OKLCH 與 CMYK 換算。
2. 瀏覽互補、類比、三分、分裂互補與單色系配色方案，點擊任一色塊即複製 HEX 色碼。
3. 檢視 50–950 色階的白/黑文字 WCAG 對比標示，一鍵複製 :root CSS 變數、Tailwind 設定或 JSON。

## 下載與限制

零外部依賴，完全於本機計算。螢幕滴管（EyeDropper API）主要支援桌面版 Chrome / Edge 等 Chromium 瀏覽器。

## 支援的色彩空間與匯出格式

| 類別 | 涵蓋內容 | 適用工作流 |
| --- | --- | --- |
| 五種色彩模型 | HEX、RGB、HSL、OKLCH、CMYK 即時雙向同步 | 兼顧網頁 CSS、現代感知均勻色域（OKLCH）與印刷參考 |
| 五種配色和諧 | 互補、類比、三分、分裂互補與單色系 | 快速建立品牌主色、強調色與輔助色 |
| Tailwind 50–950 色階 | 11 檔明暗色階＋白/黑文字 WCAG 對比度比值 | 設計系統色彩令牌與無障礙可讀性檢查 |
| 程式碼匯出 | 一鍵複製 :root CSS 變數、Tailwind 設定或 JSON | 直接貼進樣式表或前端專案使用 |

## 常見問題

### 為什麼建議同時參考 OKLCH 色碼？

OKLCH 是感知均勻的現代 CSS 色彩空間，相同明度 L 下的不同色相在人眼中明暗一致，比傳統 HSL 更適合建立協調的 UI 色階。

### 50–950 色階上的對比度數字代表什麼？

依 WCAG 2.1 相對亮度公式計算該背景搭配白字與黑字的對比度，讓你一眼確認哪種文字顏色符合 AA（≥4.5:1）可讀性標準。

### 為何部分瀏覽器無法使用「螢幕滴管」？

螢幕吸色仰賴原生 EyeDropper API，目前主要支援桌面版 Chrome、Edge 等 Chromium 瀏覽器；一般選色器與色碼輸入全平台皆可使用。

## 相關工具

- [WCAG 色彩對比度與格式轉換](https://xingzuoshe.cn/zh-hant/development/color-contrast.md): 零相依檢測 WCAG 2.1 AA/AAA 對比度並同步換算 HEX / RGB / HSL / OKLCH。
- [圖片取色與調色盤](https://xingzuoshe.cn/zh-hant/images/image-color-picker.md): 零相依擷取圖片主色調調色盤與像素精準取色，支援 HEX / RGB / HSL / OKLCH 與螢幕吸管。
- [CSS 漸層、陰影與毛玻璃產生器](https://xingzuoshe.cn/zh-hant/development/css-generator.md): 零相依視覺化產生線性/放射漸層、box-shadow 與毛玻璃 backdrop-filter 並一鍵複製。
