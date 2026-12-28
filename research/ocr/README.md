# When does an OCR line break change what gets read aloud?

The Arabic greeting **صباح الخير** starts with **صباح**. Its first spoken word sits on the right. If an OCR engine places each word in a separate fragment, reversing the words inside each fragment does nothing. A reader that processes the fragments from left to right will say the greeting backwards.

[My review of NVDA #21359](https://github.com/nvaccess/nvda/pull/21359#pullrequestreview-6534689883) shows this problem with an English sentence containing an Arabic phrase. This small Python experiment asks whether moving only the fragment boundaries changes the order of the words.

## Run it

From the repository root, with Python 3.10 or later and no additional dependencies, run

```sh
python3 research/ocr/reading_order.py
python3 -m unittest discover -s research/ocr
```

The script compares two simple rules. The first reverses runs of Arabic words inside each fragment. The second does the same across the whole row. Both use the first letter of each word to determine its direction. Each input is a single continuous sentence with known reading order.

## How the test works

For a row of five words, each of the four gaps can be cut or left alone. That gives 16 layouts, including the intact row. The word boxes never move. An exact match requires the same sequence of x coordinates as the hand-labeled reading order, so dropped or repeated words also fail.

For example, in the English greeting fixture, a cut after the second word creates these two fragments, listed in **screen order**.

| Fragment | Words by increasing x coordinate |
| --- | --- |
| First | 10 · Read, 70 · الخير |
| Second | 130 · صباح, 190 · out, 250 · loud |

The expected order is `[10, 130, 70, 190, 250]`. Reading each fragment independently gives `[10, 70, 130, 190, 250]`.

## Results on four synthetic rows

Counts show **failed layouts**. The first two columns come from the standalone script. The last comes from a separate isolated test of the Python ordering helper at [NVDA revision 62843a2](https://github.com/nvaccess/nvda/blob/62843a25276e747261c442cd14fd94150c74aebd/source/contentRecog/uwpOcr.py).

| Row | By fragment | By row | NVDA helper at 62843a2 |
| --- | ---: | ---: | ---: |
| English | 0/8 | 0/8 | 0/8 |
| Arabic | 3/4 | 0/4 | 0/4 |
| English with Arabic | 8/16 | 0/16 | 11/16 |
| French with Arabic | 16/32 | 0/32 | 22/32 |

The extra failures are informative. A cut just **after** the Arabic phrase can also change the result. In that layout the first fragment has one English word and two Arabic words. Treating the fragment as an Arabic sentence moves “Read” behind the greeting.

## Test a different implementation

Pass a function that takes a list of fragments and a language code, then returns the ordered fragments. Each fragment is a list of word dictionaries with `text`, `x`, `y`, `width` and `height` fields. From an environment where both modules are importable, an example is

```python
from reading_order import report
from contentRecog.uwpOcr import _orderWordsForReading

report(_orderWordsForReading)
```

The standalone example includes no NVDA code. I used AI assistance to build the fixtures and run these checks. They cover synthetic boxes and Python ordering logic only. They do not measure OCR recognition, actual speech output or real-world accuracy. Real documents can have multiple columns on one line, so combining every fragment would be unsafe as a general rule.
