---
title: "不可視文字チェック＆削除"
description: "ゼロ幅スペース・BOM・NBSP・双方向制御文字をハイライト検出し、一括削除・引用符正規化。"
url: "https://xingzuoshe.cn/ja/development/invisible-chars/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 不可視文字チェック＆削除

> ゼロ幅スペース・BOM・NBSP・双方向制御文字をハイライト検出し、一括削除・引用符正規化。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/invisible-chars/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. テキストを貼り付け（または例を読込）。
2. 検出された Unicode バッジを確認。
3. 削除または正規化テキストをコピー。

## ダウンロードと制限事項

外部依存ゼロ。

## 代表的な不可視文字

| コード | 名称 | 影響 |
| --- | --- | --- |
| U+200B / U+FEFF | ZWSP / BOM | 比較不一致や解析エラー |
| U+00A0 / U+202E | NBSP / RLO | 表示崩れ・偽装 |

## よくある質問

### コピペしたコードが動かない理由は？

ZWSP や BOM、曲引用符の混入がよくあります。

### 絵文字や日本語は安全？

はい、制御文字のみ除去します。

### オフライン対応？

はい、外部依存ゼロ。

## 関連ツール

- [テキスト差分比較](https://xingzuoshe.cn/ja/development/text-diff.md): 2つのテキストやコードの変更箇所をブラウザー内で即座に比較。並列・統合ビュー、行内ハイライト、パッチコピー対応。
- [正規表現テスター](https://xingzuoshe.cn/ja/development/regex-tester.md): ブラウザ内で正規表現の一致ハイライト・キャプチャ群・置換プレビュー・テンプレートを実行できます。
- [テキスト一括処理](https://xingzuoshe.cn/ja/office/text-utilities.md): 重複行削除・並び替え・空行除去・前後文字追加・命名規則変換（camel/snake/kebab）をローカルで高速実行。
