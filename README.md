# 漢字曼荼羅

漢字を点にして、同じ部首、または同じ形(口・言・木…)を含む字どうしを線で結んだネットワーク図です。

公開ページ: https://gawa4423-ai.github.io/kanji-mandala/

- 「同じ部首」と「同じ形を含む」の2つのつなぎ方を切り替えられます。
- 範囲は小学1年の80字から、KANJIDIC2 の全13108字まで選べます。
- 字をタップすると、その字の部首・含む形・つながる字が出ます。
- 2つのつなぎ方で、全体がいくつの島(連結成分)に分かれるかを数で比べられます。

## 使ったデータとライセンス

| ソース | 何に使ったか | データの時点 | ライセンス | 加えた変更 |
| --- | --- | --- | --- | --- |
| [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project)(© James William Breen and The Electronic Dictionary Research and Development Group) | 字の一覧、部首(康熙字典の214部首)、学年・常用・人名用の区分、JIS の水準、使用頻度、音読み・訓読みの1つ目 | 2021年1月時点の版(npm パッケージ [kanji](https://www.npmjs.com/package/kanji) 0.19.3、2021年1月11日公開、に収録されたもの) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)([EDRDG のライセンス](https://www.edrdg.org/edrdg/licence.html)) | 必要な項目だけを抜き出し、1字1行の形にした |
| [cjkvi-ids](https://github.com/cjkvi/cjkvi-ids) の `ids.txt`(© CJKVI Database。[CHISE IDS](https://www.chise.org/ids/) に基づく) | 字の形の分解(どの部品を含むか) | 2026年12月3日に master から取得 | GPL v2 以降 | 日本の字形(`[J]`)を優先して選び、部品の部品まで展開した。言・自・頁・貝・東・束・豆・見の分解を手で補った |
| [d3](https://d3js.org/) 7.8.5(cdnjs から読み込み) | 図の配置計算と拡大・移動 | — | ISC | なし |
| [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New)(Google Fonts から読み込み) | 文字の表示 | — | SIL Open Font License 1.1 | なし |

KANJIDIC2 は、npm パッケージ kanji(MPL-2.0)に入っている、1字1ファイルの JSON から読みました。使ったのはデータだけで、このパッケージのプログラムは含めていません。このパッケージに付いていた KANJIDIC の表示は CC BY-SA 3.0 です。3.0 には後の版で配布してよいという定めがあるので、現在の EDRDG のライセンスに合わせて 4.0 で配布します。

データは更新していません。上の時点のまま固定です。

### 利用条件の確認

[EDRDG のライセンス](https://www.edrdg.org/edrdg/licence.html)と CHISE IDS の README を読んで、次のように判断しました。法的な助言ではありません。

- KANJIDIC2(CC BY-SA 4.0):出典を示せば、商用・非商用を問わず使えて、改変もできます。改変したデータは、同じライセンスか互換のライセンスで配布します。Web で使うときは、使用目的と出典をサイトに書き、画面に謝辞を出す必要があります。そのため、この README とページの下部に載せています。
- KANJIDIC2 の特別な条件(8章):SKIP コード、ピンイン、四隅コード、韓国語の読みなどは、別の著作権者のものです。この図ではどれも使っていません。
- CHISE IDS(GPL v2 以降):再配布と改変ができます。配布するときは同じ GPL で配り、データを作る手順も一緒に出します。
- 2つのライセンスは混ぜずに、データを別のファイルに分けました。ページは読み込むときに2つを組み合わせます。EDRDG はライセンスの7章で、KANJD212 などを GPL に置く許可を撤回しているので、KANJIDIC2 由来のデータは GPL にしていません。

## ライセンス

| ファイル | 中身 | ライセンス |
| --- | --- | --- |
| `data/kanjidic.txt` | KANJIDIC2 から作ったデータ | CC BY-SA 4.0(© James William Breen and The Electronic Dictionary Research and Development Group) |
| `data/parts.txt`、`data/parts-overrides.json` | cjkvi-ids(CHISE IDS)から作った形の分解と、手で補った分解 | GPL v2 以降(`data/COPYING-parts`) |
| `index.html`、`tools/` | ページとデータを作るスクリプト | MIT(`LICENSE`) |

## ファイル

- `index.html`:ページ本体
- `data/kanjidic.txt`:`字,区分,部首番号,音読み,訓読み`。区分は 1〜6 が学年、8 が常用(中学以降)、9 が人名用、10 が JIS 第1・第2水準、11 がそれ以外
- `data/parts.txt`:`字,含む形`(部品の部品まで含む)
- `tools/build-data.js`:上の2つのソースから `data/` の2つのファイルを作るスクリプト
