---
title: "圖片去背"
description: "提取圖片主體，匯出透明 PNG。"
url: "https://xingzuoshe.cn/zh-hant/images/background-remover/"
lang: "zh-Hant"
category: "圖片工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 圖片去背

> 提取圖片主體，匯出透明 PNG。

- **線上使用**: https://xingzuoshe.cn/zh-hant/images/background-remover/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 選擇 JPG、PNG 或 WebP 圖片。
2. 點選「去背」。瀏覽器支援 WebGPU 和 float16 時自動使用 GPU，否則使用 CPU。
3. 對照左右預覽檢查主體邊緣，下載透明 PNG。

## 下載與限制

Float16 模型約 98.5 MB，Float32 模型約 191.9 MB。模型通過 ModelScope 下載，網路不可達時無法開始。512 解析度模型對細發絲和透明材質可能不夠準確。

## 執行後端比較

| 執行方式 | 模型容量 | 相容性與速度 |
| --- | --- | --- |
| WebGPU + Float16（自動優先） | 約 98.5 MB | 支援 WebGPU 與 float16 的現代瀏覽器，下載較小且推理較快 |
| CPU + Float32（自動回退） | 約 191.9 MB | 不支援 WebGPU 時的備援模式，相容性高但處理時間較長 |

## 常見問題

### 去背後匯出的透明 PNG 解析度會變小嗎？

不會。雖然模型在 512 解析度下運算前景遮罩，但下載的透明 PNG 會維持原圖完整尺寸。

### 為什麼細髮絲或玻璃等半透明邊緣可能需要微調？

512 解析度模型非常適合商品圖與清晰人像去背，但極細髮絲或半透明材質仍可能殘留少許邊緣誤差。

### 圖片會上傳到伺服器嗎？支援多大檔案？

不會上傳。除首次從 ModelScope 下載模型外，去背與匯出均在本機瀏覽器完成，支援最大 50 MB 的 JPG、PNG 或 WebP。

## 相關工具

- [圖片裁切](https://xingzuoshe.cn/zh-hant/images/image-crop-merge.md): 在瀏覽器本機依自由比例、常用畫幅或一吋/二吋證件照尺寸精確裁切，支援旋轉鏡像與三分線。
- [圖片濾鏡與調色](https://xingzuoshe.cn/zh-hant/images/image-filters.md): 零相依即時調整亮度、對比、飽和度、色相、復古、黑白、反相、模糊與圓角，匯出 PNG/JPG/WebP。
- [圖片批次壓縮與縮放](https://xingzuoshe.cn/zh-hant/images/image-compressor.md): 在瀏覽器本地依品質、最大邊長或目標容量壓縮 JPG、PNG、WebP、HEIC，並打包下載 ZIP。
