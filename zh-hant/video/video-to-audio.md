---
title: "影片擷取音訊"
description: "從影片本機擷取 MP3、M4A 或 WAV 音訊，支援 16 kHz 單聲道 WAV 直接搭配音訊轉文字。"
url: "https://xingzuoshe.cn/zh-hant/video/video-to-audio/"
lang: "zh-Hant"
category: "影片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 影片擷取音訊

> 從影片本機擷取 MP3、M4A 或 WAV 音訊，支援 16 kHz 單聲道 WAV 直接搭配音訊轉文字。

- **線上使用**: https://xingzuoshe.cn/zh-hant/video/video-to-audio/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 拖入或選擇最多 200 MB 的 MP4、MOV、MKV、WebM 或 HEVC 影片。
2. 選擇輸出音訊格式（MP3、M4A、立體聲 WAV 或 16 kHz 單聲道 WAV）。
3. 點選開始擷取，試聽後下載音訊檔案。

## 下載與限制

首次使用下載約 32 MB FFmpeg 引擎（與 HEVC 轉 MP4 共用快取），僅擷取第一路音軌。

## 輸出音訊格式比較

| 格式 | 編碼與規格 | 推薦情境 |
| --- | --- | --- |
| MP3 | libmp3lame · 192 kbps 立體聲 | 通用播放、傳送與日常分享 |
| M4A | AAC · 192 kbps（faststart） | 體積精巧清晰，適合網頁與 Apple 裝置 |
| WAV（標準） | PCM 16-bit · 44.1 kHz 立體聲無損 | 剪輯軟體後製與高品質保存 |
| WAV（16 kHz 單聲道） | PCM 16-bit · 16 kHz 單聲道 | 直接搭配音訊轉文字，免下載額外解碼元件 |

## 常見問題

### 為什麼擷取音訊比 HEVC 轉 MP4 快很多？

使用 -vn 跳過影片畫面重編碼，只處理第一路音軌。

### 想把影片對話轉成字幕怎麼操作？

先選「WAV · 16 kHz 單聲道」下載音訊，再點選結果卡片的連結開啟音訊轉文字即可。

### 如果影片沒有音軌會怎樣？

工具會明確提示找不到可擷取的音軌，不會輸出空白檔案。

## 相關工具

- [音訊轉文字](https://xingzuoshe.cn/zh-hant/audio/audio-to-text.md): 轉錄中英文錄音，對照原音校對後匯出 TXT 或 SRT 字幕。
- [音訊格式轉換與剪輯](https://xingzuoshe.cn/zh-hant/audio/audio-converter.md): 在瀏覽器本地轉換 MP3、M4A、WAV、OGG、FLAC，支援波形預覽、剪輯與音量調節。
- [HEVC 轉 MP4](https://xingzuoshe.cn/zh-hant/video/hevc-to-mp4.md): 在瀏覽器本機將 HEVC（H.265）影片轉檔為相容性更高的 H.264 MP4，免上傳檔案。
