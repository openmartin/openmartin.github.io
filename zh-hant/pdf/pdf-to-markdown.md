---
title: "PDF 轉 Markdown"
description: "逐頁辨識 PDF 文字與表格，下載 Markdown 或打包匯出圖片。"
url: "https://xingzuoshe.cn/zh-hant/pdf/pdf-to-markdown/"
lang: "zh-Hant"
category: "PDF 工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF 轉 Markdown

> 逐頁辨識 PDF 文字與表格，下載 Markdown 或打包匯出圖片。

- **線上使用**: https://xingzuoshe.cn/zh-hant/pdf/pdf-to-markdown/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇最多 100 MB、50 頁的 PDF，載入後可翻頁預覽原稿。
2. 點選「開始轉換」。辨識期間可繼續翻頁，手機上可在「PDF 原頁」和「本頁 Markdown」之間切換。
3. 對照原稿校對辨識結果。轉換完成後可複製全文、單獨下載 Markdown，或下載包含 Markdown 和已辨識圖片的 ZIP。

## 下載與限制

公式會跳過，Markdown 表格不保留跨行或跨列合併。請核對多欄文件、複雜表格和低清掃描件。加密 PDF 需先解密。

## 匯出方式與模型組成比較

| 選項 / 元件 | 輸出或容量說明 | 適用情境 |
| --- | --- | --- |
| 複製本頁 / 複製全文 | 純文字 Markdown，立即複製到剪貼簿 | 快速貼到筆記軟體、編輯器或 AI 對話視窗 |
| 下載 Markdown (.md) | 單一 Markdown 檔案，保留標題、段落與表格 | 整理進 Obsidian、Notion 或 Git 知識庫 |
| 下載 Markdown 與圖片 (ZIP) | 含 .md 與相對路徑 PNG 圖片（無圖時僅含 .md） | 完整保留圖表與插圖的離線歸檔 |
| 版面與文字模型 | Docling Heron INT8 (~68.5 MB) + PP-OCRv6 (~31.2 MB) | 一般版面與文字辨識；偵測到表格時才載入 TableFormer (~381.5 MB) |

## 常見問題

### 掃描版 PDF（純圖片頁面）也能轉成 Markdown 嗎？

可以。工具會逐頁進行版面分析與 OCR 文字辨識，無論是數位文字檔或掃描影像都能轉換。低解析度掃描件與多欄排版建議對照左側原稿校對。

### 為什麼公式被跳過，或合併儲存格的表格變平了？

目前流程會跳過數學公式，且標準 Markdown 表格語法無法保留跨列或跨欄合併。若以複雜表格為主，建議截圖後使用「從圖片擷取表格」匯出保留合併儲存格的 Excel。

### 解壓縮 ZIP 後圖片無法顯示怎麼辦？

Markdown 檔案透過相對路徑引用同目錄內的 PNG 圖片，請完整解壓縮 ZIP 並保留原有資料夾結構，不要只單獨移動 .md 檔案。

### 有密碼保護的加密 PDF 可以轉換嗎？

不行。請先使用 PDF 檢視器移除開啟密碼後再重新載入轉換。

## 相關工具

- [PDF 純文字擷取與字數](https://xingzuoshe.cn/zh-hant/pdf/pdf-extract-text.md): 免 AI 模型毫秒級擷取電子版 PDF 文字、統計字數並匯出 TXT。
- [PDF 轉圖片](https://xingzuoshe.cn/zh-hant/pdf/pdf-to-images.md): 在瀏覽器將 PDF 頁面渲染為 PNG、JPG 或 WebP 圖片，支援自訂頁碼範圍與打包 ZIP 下載。
- [從圖片擷取表格](https://xingzuoshe.cn/zh-hant/images/image-to-table.md): 辨識圖片中的中文、英文與數字，編輯表格後匯出 Excel、Markdown、CSV 或結構 JSON。
