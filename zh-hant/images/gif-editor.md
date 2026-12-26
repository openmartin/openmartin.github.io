---
title: "GIF 動圖編輯與拆幀"
description: "透過本機 FFmpeg WASM 對 GIF 變速、倒放、縮放或拆解為 PNG 序列幀 ZIP。"
url: "https://xingzuoshe.cn/zh-hant/images/gif-editor/"
lang: "zh-Hant"
category: "圖片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# GIF 動圖編輯與拆幀

> 透過本機 FFmpeg WASM 對 GIF 變速、倒放、縮放或拆解為 PNG 序列幀 ZIP。

- **線上使用**: https://xingzuoshe.cn/zh-hant/images/gif-editor/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇本機 .gif 檔案。
2. 選擇編輯模式或拆解為 PNG 序列幀 ZIP。
3. 處理完成後預覽下載。

## 下載與限制

首次執行需下載 FFmpeg WASM（約 30 MB 快取）。

## 處理模式

| 模式 | 輸出 | 適合 |
| --- | --- | --- |
| 變速 / 倒放 / 縮放 | 最佳化 GIF | 瘦身與節奏調整 |
| 拆解 PNG 序列幀 | PNG 連番 ZIP | 素材擷取與剪輯 |

## 常見問題

### 為何首次執行較慢？

首次需下載約 30 MB FFmpeg WASM 並快取。

### 寬度填 0 代表什麼？

維持原圖寬度。

### 檔案會上傳嗎？

不會，全程於本機 Web Worker 完成。

## 相關工具

- [影片轉 GIF 動圖](https://xingzuoshe.cn/zh-hant/video/video-to-gif.md): 截取短片並用 FFmpeg 兩步調色盤產生清晰 GIF，支援幀率與寬度調整。
- [圖片批次壓縮與縮放](https://xingzuoshe.cn/zh-hant/images/image-compressor.md): 在瀏覽器本地依品質、最大邊長或目標容量壓縮 JPG、PNG、WebP、HEIC，並打包下載 ZIP。
- [影片壓縮與片段裁切](https://xingzuoshe.cn/zh-hant/video/video-compressor.md): 裁切短片並在本地依解析度與 CRF 壓縮為 H.264 MP4。
