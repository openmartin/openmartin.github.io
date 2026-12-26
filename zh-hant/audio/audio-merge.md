---
title: "多軌音訊合併拼接"
description: "透過本機 FFmpeg WASM 將多段 MP3、M4A、WAV、OGG 或 FLAC 依序拼接並調整音量。"
url: "https://xingzuoshe.cn/zh-hant/audio/audio-merge/"
lang: "zh-Hant"
category: "音訊工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 多軌音訊合併拼接

> 透過本機 FFmpeg WASM 將多段 MP3、M4A、WAV、OGG 或 FLAC 依序拼接並調整音量。

- **線上使用**: https://xingzuoshe.cn/zh-hant/audio/audio-merge/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 新增 2 至 20 段音訊並調整順序。
2. 選擇輸出格式、位元率與音量倍率。
3. 合併完成後試聽並下載。

## 下載與限制

共用本機約 32 MB FFmpeg 快取。

## 輸出格式比較

| 格式 | 音質 | 體積 |
| --- | --- | --- |
| MP3 | 通用壓縮 | 較小 |
| WAV | 無損 PCM | 較大 |

## 常見問題

### 不同取樣率可合併嗎？

可以，內部會統一為 44.1 kHz 立體聲。

### 最多合併幾個檔案？

單次最多 20 段音訊。

### 會上傳嗎？

不會，全程在本機 Web Worker 執行。

## 相關工具

- [音訊格式轉換與剪輯](https://xingzuoshe.cn/zh-hant/audio/audio-converter.md): 在瀏覽器本地轉換 MP3、M4A、WAV、OGG、FLAC，支援波形預覽、剪輯與音量調節。
- [瀏覽器本地錄音機](https://xingzuoshe.cn/zh-hant/audio/voice-recorder.md): 使用麥克風即時錄音、暫停繼續並匯出無損 WAV 或 WebM，不上傳伺服器。
- [影片擷取音訊](https://xingzuoshe.cn/zh-hant/video/video-to-audio.md): 從影片本機擷取 MP3、M4A 或 WAV 音訊，支援 16 kHz 單聲道 WAV 直接搭配音訊轉文字。
