---
title: "影片轉 GIF 動圖"
description: "截取短片並用 FFmpeg 兩步調色盤產生清晰 GIF，支援幀率與寬度調整。"
url: "https://xingzuoshe.cn/zh-hant/video/video-to-gif/"
lang: "zh-Hant"
category: "影片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 影片轉 GIF 動圖

> 截取短片並用 FFmpeg 兩步調色盤產生清晰 GIF，支援幀率與寬度調整。

- **線上使用**: https://xingzuoshe.cn/zh-hant/video/video-to-gif/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇不超過 200 MB 的影片。
2. 設定起點、時長、幀率與寬度。
3. 產生後預覽並下載 GIF。

## 下載與限制

共用約 32 MB FFmpeg 快取；建議 3–15 秒短片。

## GIF 畫質與容量建議

| 參數 | 建議值 | 影響 |
| --- | --- | --- |
| 長度 | 3–15 秒 | 控制檔案大小 |
| 幀率 | 10–15 fps | 兼顧流暢與體積 |
| 寬度 | 480–640 px | 適合文件與聊天 |

## 常見問題

### 如何把 MP4 影片轉成高畫質又輕量的 GIF？

選擇上限 200 MB 的影片，設定起點與片段長度、調整幀率與輸出寬度並點選「產生 GIF」；工具以 FFmpeg 兩階段調色盤保持色彩清晰並縮小體積。

### 影片轉 GIF 建議截取多長的片段？

建議截取 3–15 秒片段，能兼顧流暢畫質、檔案大小與瀏覽器本機轉檔速度。

### 轉檔時影片會上傳到伺服器嗎？

不會。轉換過程完全在本機瀏覽器透過 FFmpeg WASM（首次載入約 32 MB 快取）完成。

## 相關工具

- [GIF 動圖編輯與拆幀](https://xingzuoshe.cn/zh-hant/images/gif-editor.md): 透過本機 FFmpeg WASM 對 GIF 變速、倒放、縮放或拆解為 PNG 序列幀 ZIP。
- [影片逐幀截封面與故事板](https://xingzuoshe.cn/zh-hant/video/video-frame-capture.md): 免下載 FFmpeg，精準擷取原解析度封面或產生多幀故事板並打包 ZIP。
- [影片壓縮與片段裁切](https://xingzuoshe.cn/zh-hant/video/video-compressor.md): 裁切短片並在本地依解析度與 CRF 壓縮為 H.264 MP4。
