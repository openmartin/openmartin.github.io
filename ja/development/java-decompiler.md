---
title: "Java デコンパイラ"
description: "Java の .class や JAR / WAR ファイルをブラウザ内でローカル逆コンパイル。CFR と Vineflower を切り替え、パッケージ別一覧・構文ハイライト・全 .java の ZIP 出力に対応。"
url: "https://xingzuoshe.cn/ja/development/java-decompiler/"
lang: "ja"
category: "開発"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Java デコンパイラ

> Java の .class や JAR / WAR ファイルをブラウザ内でローカル逆コンパイル。CFR と Vineflower を切り替え、パッケージ別一覧・構文ハイライト・全 .java の ZIP 出力に対応。

- **オンラインツール**: https://xingzuoshe.cn/ja/development/java-decompiler/
- **ローカル処理**: ファイルと入力内容はブラウザ内でローカル処理され、サーバーへ送信されません。

## 使い方

1. 1 つ以上の .class、JAR、WAR、EAR、ZIP ファイル（合計 200 MB まで）をドロップまたは選択するか、「サンプルを試す」をクリックします。
2. 左側のパッケージ別一覧から検索・選択すると、Java バイトコードのバージョンと構文ハイライト付きソースコードが表示されます。
3. CFR 0.152 と Vineflower 1.12 を切り替えて結果を比較し、コピー・単体 .java ダウンロード・全ソース ZIP エクスポートが行えます。

## ダウンロードと制限事項

初回逆コンパイル時に jsDelivr から CFR（約 3.1–6.4 MB）または Vineflower（約 3.8–4.3 MB）と fflate を取得し、以降はブラウザキャッシュを再利用します。Fat JAR / WAR 内にネストされた依存 JAR は自動展開されません。難読化やデバッグ情報なしのクラスでは元の変数名は復元されません。

## 内蔵デコンパイラエンジンの比較

| エンジン | 特徴 | 向いている用途 |
| --- | --- | --- |
| CFR 0.152 | Java 8 から最新バイトコードまで幅広い互換性があり、複雑な制御フローにも強い | サードパーティ製 JAR や古い・混在バージョンのクラス調査 |
| Vineflower 1.12 | Fernflower 系の最新フォーク。record・switch 式・ジェネリクス・ラムダをより自然なコードに復元 | Java 17/21 のモダンなコードを人間が書いた形式に近く読む用途 |

## よくある質問

### 選択した .class や JAR はサーバーへアップロードされますか？

いいえ。アーカイブ展開、クラスヘッダー解析、CFR / Vineflower による逆コンパイルはすべてブラウザ内の Web Worker でローカル実行されます。

### Spring Boot の Fat JAR や WAR ファイルにも対応していますか？

はい。トップレベルに加えて BOOT-INF/classes や WEB-INF/classes 内の .class も自動読み込みします。メモリ保護のためネストされた依存 JAR は自動展開しないため、必要に応じて展開してから開いてください。

### 内部クラス（Outer$Inner.class）が一覧に別表示されないのはなぜですか？

外部クラスが同時に含まれる場合、デコンパイラが自動的に外部クラスのソース内へ統合して復元します。内部クラスの .class 単体を開いた場合は一覧に表示され逆コンパイルできます。

### 特定のクラスで逆コンパイルが失敗したり読みにくい場合は？

上部のセレクトボックスで CFR 0.152 と Vineflower 1.12 を切り替えてお試しください。構文糖衣や例外テーブルの復元方式が異なるため補完し合えます。

## 関連ツール

- [ZIP / TAR 圧縮・解凍](https://xingzuoshe.cn/ja/office/archive-tool.md): ZIP・TAR・TAR.GZ の閲覧・個別解凍および複数ファイルの ZIP/TAR 作成をローカル実行。
- [JSON からコード型定義生成](https://xingzuoshe.cn/ja/development/json-to-types.md): JSON から TypeScript・Zod・JSON Schema・Go struct・Rust Serde・Python Pydantic・Java class をローカル生成。
- [テキスト差分比較](https://xingzuoshe.cn/ja/development/text-diff.md): 2つのテキストやコードの変更箇所をブラウザー内で即座に比較。並列・統合ビュー、行内ハイライト、パッチコピー対応。
