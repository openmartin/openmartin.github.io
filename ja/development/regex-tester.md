---
title: "正規表現テスター"
description: "ブラウザ内で正規表現の一致ハイライト・キャプチャ群・置換プレビュー・テンプレートを実行できます。"
url: "https://xingzuoshe.cn/ja/development/regex-tester/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# 正規表現テスター

> ブラウザ内で正規表現の一致ハイライト・キャプチャ群・置換プレビュー・テンプレートを実行できます。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/regex-tester/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. パターンまたはプリセットを選択します。
2. テスト文字列を貼り付けて確認します。
3. 必要に応じて置換結果をコピーします。

## ダウンロードと制限事項

外部通信ゼロ。最大 2000 件まで表示します。

## 主なフラグ

| フラグ | 意味 | 用途 |
| --- | --- | --- |
| g | グローバル | すべて一致 |
| i | 大文字小文字無視 | メール・タグ |
| m | 複数行 | ^/$ を行単位に |

## よくある質問

### 入力は送信されますか？

いいえ。ネイティブ RegExp でローカル実行します。

### テンプレートは？

メール・URL・IPv4・日付・Markdown 等を用意。

### 2000 件で切る理由は？

ブラウザのフリーズ防止です。

## 関連ツール

- [テキスト差分比較](https://xingzuoshe.cn/ja/development/text-diff.md): 2つのテキストやコードの変更箇所をブラウザー内で即座に比較。並列・統合ビュー、行内ハイライト、パッチコピー対応。
- [不可視文字チェック＆削除](https://xingzuoshe.cn/ja/development/invisible-chars.md): ゼロ幅スペース・BOM・NBSP・双方向制御文字をハイライト検出し、一括削除・引用符正規化。
- [テキスト一括処理](https://xingzuoshe.cn/ja/office/text-utilities.md): 重複行削除・並び替え・空行除去・前後文字追加・命名規則変換（camel/snake/kebab）をローカルで高速実行。
