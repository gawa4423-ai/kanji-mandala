# 漢字曼荼羅

漢字を点にして、同じ部首、または同じ形(口・言・木…)を含む字どうしを線で結んだネットワーク図です。

公開ページ: https://gawa4423-ai.github.io/kanji-mandala/

- 「同じ部首」と「同じ形を含む」の2つのつなぎ方を切り替えられます。
- 範囲は小学1年の80字から、KANJIDIC2 の全13108字まで選べます。
- 字をタップすると、その字の部首・含む形・つながる字が出ます。
- 2つのつなぎ方で、全体がいくつの島(連結成分)に分かれるかを数で比べられます。

## 使ったデータとライセンス

| ソース | 何に使ったか | ライセンス | 加えた変更 |
| --- | --- | --- | --- |
| [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project)(© Electronic Dictionaries Research Group) | 字の一覧、部首(康熙字典の214部首)、学年・常用・人名用の区分、JIS の水準、使用頻度、音読み・訓読みの1つ目 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)([EDRDG のライセンス](https://www.edrdg.org/edrdg/licence.html)) | 必要な項目だけを抜き出し、1字1行の形にした |
| [cjkvi-ids](https://github.com/cjkvi/cjkvi-ids) の `ids.txt`(© CJKVI Database。[CHISE IDS](https://www.chise.org/ids/) に基づく) | 字の形の分解(どの部品を含むか) | GPL v2 以降(CHISE IDS の条件に従う) | 日本の字形(`[J]`)を優先して選び、部品の部品まで展開した。言・自・頁・貝・東・束・豆・見の分解を手で補った(`tools/overrides.json`) |
| [d3](https://d3js.org/) 7.8.5(cdnjs から読み込み) | 図の配置計算と拡大・移動 | ISC | なし |
| [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New)(Google Fonts から読み込み) | 文字の表示 | SIL Open Font License 1.1 | なし |

KANJIDIC2 は、npm パッケージ [kanji](https://www.npmjs.com/package/kanji)(MPL-2.0)に入っている、1字1ファイルの JSON から読みました。使ったのはデータだけで、このパッケージのプログラムは含めていません。

### 利用条件の確認

- KANJIDIC2(CC BY-SA 4.0):出典を示せば、商用・非商用を問わず使えて、改変もできます。改変したデータは、同じライセンスか互換のライセンスで公開する必要があります。EDRDG のライセンスには KANJIDIC 向けの追加条件(SKIP コードなど、一部の項目の扱い)があります。この図では SKIP コードを含め、その対象となる項目を使っていません。
- CHISE IDS(GPL v2 以降):再配布と改変ができます。配布するときは同じ GPL で、元の形(このデータを作る手順)も一緒に出す必要があります。
- 2つを組み合わせたデータ `kanji-data.txt` は、どちらの条件も満たす GPL-3.0 以降で公開します。CC BY-SA 4.0 は GPL v3 との片方向の互換が Creative Commons によって認められています。CHISE IDS は「v2 以降」なので v3 で配布できます。
- 以上は公開されているライセンス文を読んで判断したもので、法的な助言ではありません。

## ライセンス

このリポジトリ(ページ、データ、ツール)は [GNU General Public License v3.0 以降](LICENSE)で公開します。

データの出典表示は上の表のとおりです。ページの下部にも同じ出典を載せています。

## ファイル

- `index.html`:ページ本体
- `kanji-data.txt`:1字1行のデータ。`字,区分,部首番号,音読み,訓読み,含む形`。区分は 1〜6 が学年、8 が常用(中学以降)、9 が人名用、10 が JIS 第1・第2水準、11 がそれ以外
- `tools/build-data.js`:上の2つのソースから `kanji-data.txt` を作るスクリプト
- `tools/overrides.json`:手で補った分解
