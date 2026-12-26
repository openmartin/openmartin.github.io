---
title: "影片壓縮與片段裁切"
description: "裁切短片並在本地依解析度與 CRF 壓縮為 H.264 MP4。"
url: "https://xingzuoshe.cn/zh-hant/video/video-compressor/"
lang: "zh-Hant"
category: "影片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 影片壓縮與片段裁切

> 裁切短片並在本地依解析度與 CRF 壓縮為 H.264 MP4。

- **線上使用**: https://xingzuoshe.cn/zh-hant/video/video-compressor/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇不超過 200 MB 的影片。
2. 設定最大寬度、畫質與時間。
3. 壓縮完成後下載 MP4。

## 下載與限制

單執行緒轉碼適合短片，共用約 32 MB 快取。

## 畫質檔位比較

| 檔位 | CRF | 特點 |
| --- | --- | --- |
| 清晰 | 23 | 接近原畫 |
| 均衡推薦 | 28 | 明顯縮小體積 |
| 極小體積 | 32 | 適合快速傳送 |

## 常見問題

### 如何將影片壓縮至 20 MB 以下方便 LINE 或 Discord 傳送？

調降最大寬度（如 720p 或 480p）、提高 CRF 壓縮等級，視需要裁切多餘片段或關閉音軌，再匯出 H.264 MP4 即可大幅縮減檔案。

### 為什麼瀏覽器壓縮影片比桌面軟體慢？

為了不將影片上傳至伺服器，單執行緒 WebAssembly FFmpeg 在瀏覽器本機記憶體中執行，因此特別適合短片快速壓縮與剪輯。

### 壓縮後會輸出什麼影片格式？

統一輸出相容性最高的 H.264 MP4 檔案，在手機、瀏覽器與通訊軟體皆可順暢播放。

## 相關工具

- [HEVC 轉 MP4](https://xingzuoshe.cn/zh-hant/video/hevc-to-mp4.md): 在瀏覽器本機將 HEVC（H.265）影片轉檔為相容性更高的 H.264 MP4，免上傳檔案。
- [影片旋轉、鏡像與變速](https://xingzuoshe.cn/zh-hant/video/video-transform.md): 糾正拍反影片（90°/180°/270°）、水平/垂直翻轉及 0.5×–2× 變速匯出 MP4。
- [影片轉 GIF 動圖](https://xingzuoshe.cn/zh-hant/video/video-to-gif.md): 截取短片並用 FFmpeg 兩步調色盤產生清晰 GIF，支援幀率與寬度調整。
