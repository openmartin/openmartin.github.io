---
title: "PDF 加浮水印與頁碼"
description: "在瀏覽器本地為 PDF 新增斜向平鋪文字浮水印與自動頁碼，支援中文即時預覽。"
url: "https://xingzuoshe.cn/zh-hant/pdf/pdf-watermark/"
lang: "zh-Hant"
category: "PDF 工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF 加浮水印與頁碼

> 在瀏覽器本地為 PDF 新增斜向平鋪文字浮水印與自動頁碼，支援中文即時預覽。

- **線上使用**: https://xingzuoshe.cn/zh-hant/pdf/pdf-watermark/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 上傳最多 100 MB 的 PDF，等待第 1 頁預覽產生。
2. 設定浮水印文字、顏色、透明度、字級、角度與間距，或勾選新增頁碼。
3. 確認預覽效果後點擊「匯出含浮水印 PDF」。

## 下載與限制

浮水印與頁碼透過 Canvas 渲染為透明 PNG 圖層嵌入，無需下載中文字型；加密 PDF 需先解密。

## 浮水印與頁碼功能說明

| 功能 | 實作方式 | 注意事項 |
| --- | --- | --- |
| 平鋪文字浮水印 | Canvas 2× 透明 PNG 圖層 | 免下載字型即支援中文與多語 |
| 自動頁碼 | 底部左/中/右（1 / N 或 1） | 字形統一清晰 |
| 即時預覽 | PDF.js 渲染第 1 頁 | 匯出前即可確認效果 |

## 常見問題

### 為何浮水印文字無法選取？

以高畫質透明 PNG 圖層嵌入可支援所有語系並增加直接移除文字的難度。

### 建議透明度為何？

18%–30% 最能兼顧防盜標示與原文可讀性。

### 可以只加頁碼嗎？

可以，清空浮水印文字並勾選「新增頁碼」即可。

## 相關工具

- [PDF 電子簽名與蓋章](https://xingzuoshe.cn/zh-hant/pdf/pdf-sign.md): 手寫簽名、上傳透明印章或產生文字章並定位到任意 PDF 頁匯出，絕不上傳。
- [PDF 合併](https://xingzuoshe.cn/zh-hant/pdf/pdf-merge-split.md): 在瀏覽器本機將多份 PDF 合併為單一檔案，支援拖曳與箭頭調整順序，絕不上傳。
- [PDF 頁面整理](https://xingzuoshe.cn/zh-hant/pdf/pdf-organizer.md): 視覺化旋轉、排序、複製或刪除 PDF 頁面並匯出新文件，完全在本地執行。
