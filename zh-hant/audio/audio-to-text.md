---
title: "音訊轉文字"
description: "轉錄中英文錄音，對照原音校對後匯出 TXT 或 SRT 字幕。"
url: "https://xingzuoshe.cn/zh-hant/audio/audio-to-text/"
lang: "zh-Hant"
category: "音訊工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 音訊轉文字

> 轉錄中英文錄音，對照原音校對後匯出 TXT 或 SRT 字幕。

- **線上使用**: https://xingzuoshe.cn/zh-hant/audio/audio-to-text/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇或拖入音訊檔案，最多 100 MB、30 分鐘。
2. 選擇錄音語言和辨識模型，開始轉錄。
3. 點選時間試聽原音，校對各段文字後複製或下載。

## 下載與限制

Whisper base 約 80 MB，Whisper small 約 252 MB。噪聲、方言和靜音可能導致誤辨識，模型無法區分說話人。

## Whisper 模型與匯出格式比較

| 選項 | 容量 / 格式說明 | 建議情境 |
| --- | --- | --- |
| 標準 · Whisper base | 模型約 80 MB，下載與轉錄較快 | 發音清晰、背景安靜的單人筆記或錄音 |
| 高精度 · Whisper small | 模型約 252 MB，中英文辨識更準確 | 語速較快、專有名詞較多或略有環境音的錄音 |
| 純文字 (TXT) | 校對後的段落逐字稿 | 會議紀錄、訪談稿與學習筆記 |
| 字幕檔 (SRT) | 含完整時間軸的 SubRip 字幕 | 匯入剪映、Premiere、DaVinci Resolve 或 YouTube |

## 常見問題

### 為什麼 MP3 或 M4A 比 WAV 多下載一個元件？

16 kHz 單聲道 PCM WAV 可由約 23 MB 的語音元件直接讀取；MP3、M4A、OGG 等格式會按需額外載入約 32 MB 的解碼元件，之後由瀏覽器快取。

### 可以自動區分不同說話者嗎？

目前不支援說話者分離。多人重疊發言或明顯噪音可能導致誤辨識，可點擊時間戳記試聽原音並直接修改文字。

### 單檔最長與最大限制是多少？

單次支援最大 100 MB、最長 30 分鐘的 WAV、MP3、M4A 或 OGG 檔案。較長錄音建議分段處理。

## 相關工具

- [影片擷取音訊](https://xingzuoshe.cn/zh-hant/video/video-to-audio.md): 從影片本機擷取 MP3、M4A 或 WAV 音訊，支援 16 kHz 單聲道 WAV 直接搭配音訊轉文字。
- [中文文字轉語音](https://xingzuoshe.cn/zh-hant/audio/chinese-text-to-speech.md): 選擇音色和語速，把中文文字轉成普通話 WAV 音訊。
- [字幕格式轉換與調軸](https://xingzuoshe.cn/zh-hant/video/subtitle-converter.md): 零依賴轉換 SRT / WebVTT / TXT，支援時間偏移與雙語合併。
