---
title: "從圖片擷取表格"
description: "辨識圖片中的中文、英文與數字，編輯表格後匯出 Excel、Markdown、CSV 或結構 JSON。"
url: "https://xingzuoshe.cn/zh-hant/images/image-to-table/"
lang: "zh-Hant"
category: "圖片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 從圖片擷取表格

> 辨識圖片中的中文、英文與數字，編輯表格後匯出 Excel、Markdown、CSV 或結構 JSON。

- **線上使用**: https://xingzuoshe.cn/zh-hant/images/image-to-table/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 拖曳或選擇一張裁剪完整、方向正確的表格圖片。
2. 選擇快速或精準模式，確認下載提示後點選開始辨識。
3. 對照原圖核對合併關係，雙擊儲存格或使用輸入欄校對文字，下載 Excel、Markdown、CSV 或結構 JSON。

## 下載與限制

快速模式模型與字典約 39.0 MB，精準模式約 412.7 MB，均需執行元件；首次下載總量見模式提示。Excel 保留辨識的合併儲存格，Markdown 和 CSV 的文字只放在合併區域左上角。複雜排版、低解析度和手寫內容可能辨識失敗，請核對結果。

## 辨識模式與匯出格式比較

| 模式 / 格式 | 下載容量或結構特性 | 建議情境 |
| --- | --- | --- |
| 快速模式 (SLANet+) | 模型與字典約 39.0 MB，下載快、執行迅速 | 框線清楚、結構單純的表格截圖 |
| 精準模式 (TableFormer) | 模型與字典約 412.7 MB，結構還原更準確 | 多層表頭、合併儲存格或無框線表格 |
| Excel (.xlsx) | 保留合併儲存格（首次匯出載入 ~0.94 MB 元件） | 財務報表、清單整理與試算表計算 |
| Markdown / CSV / JSON | MD 與 CSV 合併文字寫入左上角；JSON 保留合併資訊 | 技術文件、腳本處理或程式串接 |

## 常見問題

### 如何提升表格圖片的辨識準確率？

上傳前先裁切為單一完整、方向正向的表格圖片。遇到多層表頭或無框線表格時，選擇「精準模式」會更穩定。

### Excel、Markdown 與 CSV 在合併儲存格上有何差異？

Excel (.xlsx) 會完整保留跨列與跨欄合併；Markdown（第一列作為表頭）與 CSV 無法表示合併儲存格，因此文字僅寫入合併區左上角。

### 辨識後可以在下載前手動修改內容嗎？

可以。雙擊儲存格或使用上方輸入欄即可修改文字，也支援合併、取消合併與復原重做，所有匯出格式皆套用最新編輯結果。

## 相關工具

- [Excel / CSV 線上檢視與轉換](https://xingzuoshe.cn/zh-hant/office/spreadsheet-tool.md): 本機開啟 .xlsx / .csv / .tsv、切換工作表、篩選並互轉 CSV、JSON 與 Excel。
- [圖片文字辨識](https://xingzuoshe.cn/zh-hant/images/image-to-text.md): PP-OCRv6 small 辨識中文、英文和數字。
- [PDF 轉 Markdown](https://xingzuoshe.cn/zh-hant/pdf/pdf-to-markdown.md): 逐頁辨識 PDF 文字與表格，下載 Markdown 或打包匯出圖片。
