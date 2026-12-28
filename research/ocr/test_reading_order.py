import unittest

from reading_order import ROWS, boxes, by_fragment, by_row, evaluate, partitions


class ReadingOrderTests(unittest.TestCase):
    def test_all_cuts_keep_the_same_boxes(self):
        for row in ROWS:
            size = len(row.visual)
            layouts = list(partitions(size))
            self.assertEqual(len(set(layouts)), 2 ** (size - 1))
            for cuts in layouts:
                parts = boxes(row, cuts)
                self.assertTrue(all(parts))
                self.assertEqual([word for part in parts for word in part], boxes(row, ())[0])

    def test_fragment_rule_fails_only_when_arabic_run_is_split(self):
        for row in ROWS[2:]:
            failed = [cuts for cuts, _, _ in evaluate(by_fragment, row)]
            self.assertEqual(failed, [c for c in partitions(len(row.visual)) if 2 in c])

    def test_monolingual_controls(self):
        for row in ROWS[:2]:
            failures = evaluate(by_fragment, row)
            if row.language == "en-US":
                self.assertEqual(failures, [])
            else:
                self.assertEqual([f[0] for f in failures], [(1,), (2,), (1, 2)])

    def test_whole_row_matches_manual_orders(self):
        for row in ROWS:
            with self.subTest(row=row.name):
                self.assertEqual(evaluate(by_row, row), [])

    def test_missing_and_duplicate_words_are_detected(self):
        for invalid in (lambda p, lang: [], lambda p, lang: p + p):
            self.assertEqual(len(evaluate(invalid, ROWS[0])), 8)


if __name__ == "__main__":
    unittest.main()
