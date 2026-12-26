---
title: "画像の背景を削除"
description: "BiRefNet Lite 512で被写体を分離し、元の寸法のまま透過PNGを保存します。"
url: "https://xingzuoshe.cn/ja/images/background-remover/"
lang: "ja"
category: "画像"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 画像の背景を削除

> BiRefNet Lite 512で被写体を分離し、元の寸法のまま透過PNGを保存します。

- **オンラインツール**: https://xingzuoshe.cn/ja/images/background-remover/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. JPG、PNG、またはWebP画像を選択してください。
2. 「背景を除去」を選択してください。このツールは、対応している環境ではWebGPUとfloat16を使用し、そうでない場合はCPUにフォールバックします。
3. 被写体の輪郭を元画像と比較し、その後、透明なPNGをダウンロードしてください。

## ダウンロードと制限事項

Float16の重みは約98.5MB、Float32の重みは約191.9MBです。初回利用時にはModelScopeへの接続が必要です。512解像度のモデルでは、細かい毛髪や半透明のエッジを見落とすことがあります。

## ローカル実行バックエンドの比較

| 実行方式 | モデル容量 | 対応環境と速度 |
| --- | --- | --- |
| WebGPU + Float16（自動優先） | 約98.5 MB | WebGPUとfloat16対応の最新ブラウザー向け。高速かつ軽量 |
| CPU + Float32（自動フォールバック） | 約191.9 MB | WebGPU非対応環境でも動作。大きな画像では処理時間が長め |

## よくある質問

### 背景を削除すると画像の解像度は小さくなりますか？

いいえ。BiRefNet Liteは512解像度でマスクを推定しますが、保存される透過PNGは元画像と同じ縦横サイズを保持します。

### 細い髪の毛やガラスの輪郭が少し残るのはなぜですか？

512解像度モデルは商品写真や人物の切り抜きに優れていますが、極細の毛髪や半透明の縁ではわずかに調整が必要になる場合があります。

### 画像はサーバーにアップロードされますか？

いいえ。初回にModelScopeからモデルを読み込むだけで、切り抜きと透過PNG生成はすべて端末内で完結します（JPG/PNG/WebP、最大50 MB）。

## 関連ツール

- [画像トリミング](https://xingzuoshe.cn/ja/images/image-crop-merge.md): 自由比率・定番比率・証明写真サイズでローカル切り抜き。回転・反転・三分割ガイド対応。
- [画像フィルター＆色調補正](https://xingzuoshe.cn/ja/images/image-filters.md): 明るさ・コントラスト・彩度・色相・セピア・白黒・反転・ぼかし・角丸をリアルタイム調整。
- [画像一括圧縮・リサイズ](https://xingzuoshe.cn/ja/images/image-compressor.md): JPG・PNG・WebP・HEIC 画像を品質・最大辺・目標 KB でローカル圧縮し、ZIP でまとめて保存できます。
