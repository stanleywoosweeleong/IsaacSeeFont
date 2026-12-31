# 施明思手书圣经 (Isaac See Handwritten Bible)
https://stanleywoosweeleong.github.io/IsaacSeeFont/

The whole Chinese Union Version in the handwriting of Elder Isaac See (施明思长老). He wrote out the Gospel of John with fountain pens in December 2026; the font is made from those 64 pages. Simplified Chinese, 神 edition, works offline. It has the same features as 書法聖經 (https://stanleywoosweeleong.github.io/ChineseBible/), with one hand in place of the six masters.

## Where the characters come from
- His own characters come first, cut from the manuscript. They make up about nine tenths of the running text of the Bible.
- The rest are built from strokes and parts of his own characters. In the app, 标出哪些字不是亲笔 marks them. `src/data.json` holds the list.
- Stroke positions of the built characters were guided by Make Me a Hanzi (Arphic Public License).

## Files
- `src/` template, script and data. `python3 build.py` writes `index.html` (the app) and `preview.html` (the same without the web app links).
- `fonts/isaac-<number>.woff2`: the characters of the Bible, with upright-page punctuation (`vert`).
- `text/cuvs-<number>.txt`: `book|chapter|verse|last verse|text`. `[ ]` marks words the translators added.
- The wording follows the traditional 和合本 throughout, as in the copy Elder See wrote from (该撒, 撒玛利亚, 希利尼, 流便, 推罗, 玛代, 古列, 西乃, 利巴嫩, 不至, 儆醒, 姐姐). Checked against two complete 和合本 texts. His copying slips in John are corrected to it, set in his own handwriting. Punctuation, verse numbers and printed notes stay as in the base text.
- The previous font and text file stay in the folder, for phones that still have the older page.
- `src/pdf.js`, `pdf/<hand>-<number>.bin`: 整卷存成 PDF. The phone makes the file itself, across or down, in the chosen hand. The `.bin` holds the outlines and spacing of the same-numbered web font; make a new one whenever that font gets a new number, and keep the previous one.
- `sw.js`: updates itself. No version to bump.

**To correct the font or the text:** give the file a new number. The font number is `ver` in `src/data.json`; the text name is in `src/app.js`. Then build. Files with an old number are never fetched again by a phone that has them.

## Font installer
`install/` puts the font on an iPhone (configuration profile), gives the TTF file to Android and computers, and turns short text into a picture. Build it with `python3 install/build.py`. The installable font also holds everyday characters outside the Bible, figures and English letters.
