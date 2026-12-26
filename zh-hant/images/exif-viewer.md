---
title: "EXIF 資訊提取與檢視"
description: "在瀏覽器本機深度提取照片 EXIF、相機鏡頭曝光參數、GPS 經緯度（十進位／度分秒）與 IPTC/XMP/ICC 全部中繼資料，支援檢索篩選與 JSON/CSV 匯出。"
url: "https://xingzuoshe.cn/zh-hant/images/exif-viewer/"
lang: "zh-Hant"
category: "圖片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# EXIF 資訊提取與檢視

> 在瀏覽器本機深度提取照片 EXIF、相機鏡頭曝光參數、GPS 經緯度（十進位／度分秒）與 IPTC/XMP/ICC 全部中繼資料，支援檢索篩選與 JSON/CSV 匯出。

- **線上使用**: https://xingzuoshe.cn/zh-hant/images/exif-viewer/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 拖入、選擇或按 Ctrl+V 貼上最多 30 張照片，或點擊「載入範例照片」立即體驗。
2. 檢視相機鏡頭與快門光圈 ISO 概覽、GPS 定位座標與地圖連結，並依分組或關鍵字搜尋全部中繼資料。
3. 一鍵複製單一欄位或拍攝參數摘要，或匯出單圖 JSON/CSV 及多圖批次摘要 CSV。

## 下載與限制

支援 JPG、HEIC/HEIF、TIFF、PNG、WebP 與 AVIF，單張上限 50 MB。首次解析按需從 jsDelivr 載入 exifr 元件，照片絕不上傳伺服器。

## 不同圖片格式的中繼資料支援情況

| 圖片格式 | 常見可提取中繼資料 | 說明 |
| --- | --- | --- |
| JPEG / JPG | EXIF、GPS、IPTC、XMP、ICC、內嵌縮圖 | 手機與相機直出原圖資訊最完整 |
| HEIC / HEIF | EXIF、GPS、XMP、ICC | iPhone 常見原圖格式，本機直接解析 |
| TIFF / PNG / WebP / AVIF | EXIF、IHDR、XMP、ICC | 截圖或經社群平台壓縮的圖片通常會移除 EXIF |

## 常見問題

### 為什麼有些圖片提取不到相機與 GPS 資訊？

通訊軟體、社群平台傳送或截圖儲存時通常會自動剝離 EXIF 與 GPS 欄位。請使用相機或手機直出的原始檔案。

### 提取 EXIF 會把我的照片上傳到伺服器嗎？

不會。所有解析皆透過瀏覽器本機的 exifr 元件在記憶體中完成，原圖與 GPS 座標絕不離開你的裝置。

### EXIF 資訊提取與 EXIF 清除工具有何不同？

本工具專注於深度檢視、搜尋、複製拍攝參數與批次匯出 JSON/CSV 報表；若需在分享前無損刪除隱私欄位，可前往「圖片隱私擦除（EXIF 清除）」。

## 相關工具

- [圖片隱私擦除（EXIF 清除）](https://xingzuoshe.cn/zh-hant/images/image-exif-cleaner.md): 查看照片裝置、時間與 GPS 定位，並一鍵無損清除 EXIF 中繼資料。
- [圖片格式轉檔](https://xingzuoshe.cn/zh-hant/images/image-format-converter.md): JPG、PNG、WebP、GIF、AVIF、HEIC、HEIF、TIFF 轉 JPG / PNG / WebP。
- [圖片批次壓縮與縮放](https://xingzuoshe.cn/zh-hant/images/image-compressor.md): 在瀏覽器本地依品質、最大邊長或目標容量壓縮 JPG、PNG、WebP、HEIC，並打包下載 ZIP。
