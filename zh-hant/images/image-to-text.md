---
title: "圖片文字辨識"
description: "PP-OCRv6 small 辨識中文、英文和數字。"
url: "https://xingzuoshe.cn/zh-hant/images/image-to-text/"
lang: "zh-Hant"
category: "圖片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 圖片文字辨識

> PP-OCRv6 small 辨識中文、英文和數字。

- **線上使用**: https://xingzuoshe.cn/zh-hant/images/image-to-text/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 拖入或選擇圖片，在預覽中確認文字方向。
2. 點選「開始辨識文字」，等待模型載入和辨識完成。
3. 對照原圖校對文字，下載修改後的 TXT，或匯出含區域座標和信心水準的原始辨識 JSON。

## 下載與限制

複雜排版和手寫體可能辨識錯誤，不保留原始排版。

## 匯出格式比較

| 格式 | 包含內容 | 適用情境 |
| --- | --- | --- |
| 純文字 (TXT) | 經校對修改後的辨識文字 | 擷取截圖文字、收據、簡報或筆記內容 |
| 辨識結果 (JSON) | 原始文字、區域座標與信心水準分數 | 開發者除錯、座標定位或批次後處理 |

## 常見問題

### 支援哪些語言？可以辨識手寫字嗎？

工具採用 PP-OCRv6 small 模型，專精於中文、英文與數字印刷體。潦草手寫體或模糊照片容易誤辨識，建議使用清晰截圖。

### 上傳超高解析度照片會失敗嗎？

不會。超過 4000 萬像素的圖片會在瀏覽器本機自動等比縮小後再辨識，確保穩定執行且不上傳圖片。

### 會保留原本的多欄文件排版嗎？

不會。本工具著重於擷取文字內容；若需保留段落結構與表格，請改用「PDF 轉 Markdown」或「從圖片擷取表格」。

## 相關工具

- [PDF 轉 Markdown](https://xingzuoshe.cn/zh-hant/pdf/pdf-to-markdown.md): 逐頁辨識 PDF 文字與表格，下載 Markdown 或打包匯出圖片。
- [從圖片擷取表格](https://xingzuoshe.cn/zh-hant/images/image-to-table.md): 辨識圖片中的中文、英文與數字，編輯表格後匯出 Excel、Markdown、CSV 或結構 JSON。
- [文字批次處理](https://xingzuoshe.cn/zh-hant/office/text-utilities.md): 零依賴於本機完成文字去重、排序、反轉、去空行、前後綴包裹與命名風格轉換（camel/snake/kebab）。
