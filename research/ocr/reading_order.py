"""Measure how OCR fragment boundaries affect the reading order of one row."""

from dataclasses import dataclass
from itertools import combinations
from unicodedata import bidirectional


@dataclass(frozen=True)
class Row:
    name: str
    language: str
    visual: tuple[str, ...]  # leftmost word first
    expected: tuple[int, ...]  # indices into visual, in reading order


ROWS = (
    Row("English", "en-US", ("Read", "this", "out", "loud"), (0, 1, 2, 3)),
    Row("Arabic", "ar-MA", ("الآن", "الباب", "افتح"), (2, 1, 0)),
    Row("English + Arabic", "en-US",
        ("Read", "الخير", "صباح", "out", "loud"), (0, 2, 1, 3, 4)),
    Row("French + Arabic", "fr-FR",
        ("Lisez", "البيت", "باب", "à", "voix", "haute"), (0, 2, 1, 3, 4, 5)),
)


def partitions(size):
    """Yield all ways to cut a short row into nonempty contiguous fragments."""
    for count in range(size):
        yield from combinations(range(1, size), count)


def boxes(row, cuts):
    """Give every layout fresh boxes so one run cannot modify another."""
    words = [
        dict(text=word, x=10 + i * 60, y=10, width=50, height=20)
        for i, word in enumerate(row.visual)
    ]
    stops = (0, *cuts, len(words))
    return [words[a:b] for a, b in zip(stops, stops[1:])]


def evaluate(order, row):
    """Call order(fragments, language) and return all failures, smallest cuts first."""
    expected = [10 + i * 60 for i in row.expected]
    failures = []
    for cuts in partitions(len(row.visual)):
        result = order(boxes(row, cuts), row.language)
        actual = [word["x"] for line in result for word in line]
        if actual != expected:
            failures.append((cuts, expected, actual))
    return failures


def reverse_runs(words):
    """Toy rule for fixtures with unambiguous, strong initial letters only."""
    result, pending = [], []
    for word in words:
        if bidirectional(word["text"][0]) in {"R", "AL"}:
            pending.append(word)
        else:
            result.extend(reversed(pending))
            pending.clear()
            result.append(word)
    result.extend(reversed(pending))
    return result


def by_fragment(fragments, language):
    return [reverse_runs(part) for part in fragments]


def by_row(fragments, language):
    return [reverse_runs(word for part in fragments for word in part)]


def report(order):
    for row in ROWS:
        failures = evaluate(order, row)
        total = 2 ** (len(row.visual) - 1)
        print(f"{row.name:20} {len(failures):2}/{total} layouts failed")
        if failures:
            cuts, expected, actual = failures[0]
            print(f"  cuts={cuts}  expected={expected}  actual={actual}")


if __name__ == "__main__":
    for order in (by_fragment, by_row):
        print(order.__name__)
        report(order)
