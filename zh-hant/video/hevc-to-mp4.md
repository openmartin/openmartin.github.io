---
title: "HEVC 轉 MP4"
description: "在瀏覽器本機將 HEVC（H.265）影片轉檔為相容性更高的 H.264 MP4，免上傳檔案。"
url: "https://xingzuoshe.cn/zh-hant/video/hevc-to-mp4/"
lang: "zh-Hant"
category: "影片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# HEVC 轉 MP4

> 在瀏覽器本機將 HEVC（H.265）影片轉檔為相容性更高的 H.264 MP4，免上傳檔案。

- **線上使用**: https://xingzuoshe.cn/zh-hant/video/hevc-to-mp4/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇最多 200 MB 的 MP4、MOV、MKV 或 HEVC 檔案。
2. 選擇尺寸並開始轉檔。
3. 試聽播放結果，下載 MP4。

## 下載與限制

首次下載約 32 MB 的 FFmpeg 引擎，無 AI 模型。僅保留第一路影片及音訊，輸出 H.264 / AAC。瀏覽器轉檔較慢，建議短影片。

## 輸出尺寸與轉檔規格比較

| 設定 / 項目 | 輸出規格 | 適用情境 |
| --- | --- | --- |
| 保持原尺寸 | 原始解析度 · H.264 影像 + AAC 音訊 MP4 | 畫質優先、長度較短的高畫質片段 |
| 長邊最多 1920 像素 | 將 4K 等超高解析度等比縮至 1080p 以內 | 大幅加快瀏覽器轉檔速度並縮小檔案方便傳送 |
| FFmpeg 引擎 | 首次約 32 MB 下載（無 AI 模型） | 瀏覽器自動快取，影片全程不上傳 |

## 常見問題

### 為什麼 iPhone 或相機拍的影片在 Windows 只有聲音沒有畫面？

許多裝置預設使用 HEVC (H.265) 編碼，若電腦缺少對應解碼器就無法顯示畫面。轉為相容性最高的 H.264 / AAC MP4 即可在各平台正常播放。

### 為什麼瀏覽器轉檔比桌面軟體慢？

本工具透過 FFmpeg WebAssembly 在本機 CPU 轉檔，省去安裝與上傳等待，因此較適合 200 MB 以內的短片；4K 影片建議開啟「長邊最多 1920 像素」。

### 原片有多條音軌或內嵌字幕會保留嗎？

不會。為確保播放相容性，僅保留第一路影像與第一路音訊。

## 相關工具

- [影片壓縮與片段裁切](https://xingzuoshe.cn/zh-hant/video/video-compressor.md): 裁切短片並在本地依解析度與 CRF 壓縮為 H.264 MP4。
- [影片擷取音訊](https://xingzuoshe.cn/zh-hant/video/video-to-audio.md): 從影片本機擷取 MP3、M4A 或 WAV 音訊，支援 16 kHz 單聲道 WAV 直接搭配音訊轉文字。
- [影片旋轉、鏡像與變速](https://xingzuoshe.cn/zh-hant/video/video-transform.md): 糾正拍反影片（90°/180°/270°）、水平/垂直翻轉及 0.5×–2× 變速匯出 MP4。
