---
title: "PDF 轉圖片"
description: "在瀏覽器將 PDF 頁面渲染為 PNG、JPG 或 WebP 圖片，支援自訂頁碼範圍與打包 ZIP 下載。"
url: "https://xingzuoshe.cn/zh-hant/pdf/pdf-to-images/"
lang: "zh-Hant"
category: "PDF 工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF 轉圖片

> 在瀏覽器將 PDF 頁面渲染為 PNG、JPG 或 WebP 圖片，支援自訂頁碼範圍與打包 ZIP 下載。

- **線上使用**: https://xingzuoshe.cn/zh-hant/pdf/pdf-to-images/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇最多 100 MB、50 頁的 PDF 檔案。
2. 選擇輸出格式（PNG / JPG / WebP）、清晰度倍率（1× / 1.5× / 2×）與可選頁碼範圍。
3. 點選開始轉換，逐頁下載縮圖或一鍵打包下載全部圖片 ZIP。

## 下載與限制

單邊渲染上限為 4096 像素以避免記憶體不足。JPG 會以白色填補透明背景。加密 PDF 需先移除密碼。

## 輸出格式與清晰度倍率比較

| 選項 | 畫質與容量 | 適用情境 |
| --- | --- | --- |
| PNG（無損） | 文字邊緣銳利無壓縮雜訊，檔案較大 | 文件截圖、表格圖片、OCR 與印刷 |
| JPG（90% 品質） | 自動白色背景，檔案明顯更小 | 照片型 PDF 與快速分享 |
| WebP（90% 品質） | 兼顧清晰度與小體積 | 網頁嵌入與預覽 |
| 1× / 1.5× / 2× | 72 DPI 基準，單邊上限 4096 px | 螢幕瀏覽選 1×/1.5×，細節放大選 2× |

## 常見問題

### 可以只轉換 PDF 中的部分頁面嗎？

可以。在頁碼範圍輸入如 1-3, 5, 8-10，支援自動去重與排序；留空則匯出全部頁面。

### 為什麼單邊上限為 4096 像素？

避免超大尺寸圖面在渲染時耗盡瀏覽器記憶體而當機。

### 需要上傳檔案或下載 AI 模型嗎？

不需要。僅按需載入 PDF.js 與 fflate 打包元件，全程於本機完成。

## 相關工具

- [圖片合併轉 PDF](https://xingzuoshe.cn/zh-hant/pdf/images-to-pdf.md): 將多張 JPG、PNG、WebP 或 HEIC 圖片排序合併為單一 PDF，支援 A4、Letter 與自適應尺寸。
- [PDF 合併](https://xingzuoshe.cn/zh-hant/pdf/pdf-merge-split.md): 在瀏覽器本機將多份 PDF 合併為單一檔案，支援拖曳與箭頭調整順序，絕不上傳。
- [圖片格式轉檔](https://xingzuoshe.cn/zh-hant/images/image-format-converter.md): JPG、PNG、WebP、GIF、AVIF、HEIC、HEIF、TIFF 轉 JPG / PNG / WebP。
