---
title: "LLM Token 計數與 RAG 分塊"
description: "零相依估算文字 Token 數，對比 GPT/Claude/Gemini 上下文視窗占用並預覽 RAG 分塊。"
url: "https://xingzuoshe.cn/zh-hant/development/llm-token-counter/"
lang: "zh-Hant"
category: "開發工具"
price: "Free"
privacy: "Browser-local, zero upload"
---

# LLM Token 計數與 RAG 分塊

> 零相依估算文字 Token 數，對比 GPT/Claude/Gemini 上下文視窗占用並預覽 RAG 分塊。

- **線上使用**: https://xingzuoshe.cn/zh-hant/development/llm-token-counter/
- **本機處理**: 檔案與輸入內容在瀏覽器本機處理，不上傳伺服器。

## 操作步驟

1. 貼上 Prompt、文件或程式碼檢視統計。
2. 比較主流模型上下文窗口比例。
3. 調整塊大小與重疊字元預覽切片。

## 下載與限制

零外部相依（近似 BPE 啟發式估算）。

## 上下文視窗比較

| 模型 | 上限 | 說明 |
| --- | --- | --- |
| GPT-4o / o3 | 128K tokens | 近似估算 |
| Claude / Gemini | 200K / 1M tokens | 即時占用條 |

## 常見問題

### 與官方完全相同嗎？

此為近似 BPE 估算（中文約 1.15 token/字）。

### RAG 重疊設多少？

通常為塊大小的 10%–20%。

### Prompt 會上傳嗎？

不會，完全於本機計算。

## 相關工具

- [隱藏字元檢測與清理](https://xingzuoshe.cn/zh-hant/development/invisible-chars.md): 零相依檢測並高亮零寬空格、BOM、不換行空格與雙向控制符，一鍵清理與正規化。
- [文字差異比對](https://xingzuoshe.cn/zh-hant/development/text-diff.md): 在瀏覽器本機逐行與行內比對兩段文字或程式碼，支援並排/統一檢視與複製 Unified Diff 補丁。
- [Markdown 即時預覽與匯出](https://xingzuoshe.cn/zh-hant/development/markdown-preview.md): 分欄即時預覽 Markdown，經 DOMPurify 淨化，支援匯出 HTML/.md 與列印 PDF。
