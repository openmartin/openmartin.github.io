---
title: "音訊格式轉換與剪輯"
description: "在瀏覽器本地轉換 MP3、M4A、WAV、OGG、FLAC，支援波形預覽、剪輯與音量調節。"
url: "https://xingzuoshe.cn/zh-hant/audio/audio-converter/"
lang: "zh-Hant"
category: "音訊工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 音訊格式轉換與剪輯

> 在瀏覽器本地轉換 MP3、M4A、WAV、OGG、FLAC，支援波形預覽、剪輯與音量調節。

- **線上使用**: https://xingzuoshe.cn/zh-hant/audio/audio-converter/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 拖入不超過 100 MB 的音訊檔。
2. 設定輸出格式、起止秒數與音量。
3. 轉換後試聽並下載。

## 下載與限制

首次按需載入約 32 MB FFmpeg（共用快取）。

## 常用輸出格式比較

| 格式 | 編碼特性 | 推薦用途 |
| --- | --- | --- |
| MP3 192k | 高相容有損壓縮 | 跨裝置分享 |
| M4A 192k | AAC 同碼率更清晰 | 輕量歸檔 |
| WAV 16k 單聲道 | 專為語音辨識最佳化 | 直接用於音訊轉文字 |

## 常見問題

### 為何 WAV 比 MP3 大很多？

WAV 儲存未壓縮 PCM 資料；轉文字建議選 16 kHz 單聲道 WAV。

### 可剪掉開頭結尾靜音嗎？

填寫開始與結束秒數即可只匯出該區段。

### 錄音會上傳伺服器嗎？

不會，FFmpeg 完全在瀏覽器本地執行。

## 相關工具

- [多軌音訊合併拼接](https://xingzuoshe.cn/zh-hant/audio/audio-merge.md): 透過本機 FFmpeg WASM 將多段 MP3、M4A、WAV、OGG 或 FLAC 依序拼接並調整音量。
- [影片擷取音訊](https://xingzuoshe.cn/zh-hant/video/video-to-audio.md): 從影片本機擷取 MP3、M4A 或 WAV 音訊，支援 16 kHz 單聲道 WAV 直接搭配音訊轉文字。
- [瀏覽器本地錄音機](https://xingzuoshe.cn/zh-hant/audio/voice-recorder.md): 使用麥克風即時錄音、暫停繼續並匯出無損 WAV 或 WebM，不上傳伺服器。
