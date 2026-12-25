import unittest
from datetime import datetime, timedelta, timezone

from lead_time import Report, score

H = timedelta(hours=1)
T = datetime(2026, 6, 1, tzinfo=timezone.utc)


class WarningTests(unittest.TestCase):
    def test_window_edges(self):
        for hours in (48, 72):
            with self.subTest(hours=hours):
                self.assertEqual(score([("A", T)], [("A", T + hours * H)]),
                                 Report((hours * H,), 0, 0))

    def test_outside_window(self):
        for lead in (48 * H - timedelta(seconds=1), 72 * H + timedelta(seconds=1)):
            self.assertEqual(score([("A", T)], [("A", T + lead)]), Report((), 1, 1))

    def test_first_eligible_warning_wins(self):
        report = score([("A", T - h * H) for h in (52, 61, 80)], [("A", T)])
        self.assertEqual(report, Report((61 * H,), 2, 0))
        self.assertAlmostEqual(report.precision, 1 / 3)
        self.assertEqual(report.recall, 1)

    def test_different_assets(self):
        self.assertEqual(score([("B", T - 60 * H)], [("A", T)]), Report((), 1, 1))

    def test_alarms_do_not_cross_failures(self):
        alerts = [("A", T - H), ("A", T)]
        self.assertEqual(score(alerts, [("A", T + 60 * H), ("A", T)]), Report((), 2, 2))

    def test_repeated_failures(self):
        alerts = [("A", T + 20 * H), ("A", T - 60 * H)]
        self.assertEqual(score(alerts, [("A", T + 90 * H), ("A", T)]),
                         Report((60 * H, 70 * H), 0, 0))

    def test_timezone_conversion(self):
        shifted = T.astimezone(timezone(2 * H))
        self.assertEqual(score([("A", shifted)], [("A", T + 48 * H)]).recall, 1)

    def test_undefined_rates(self):
        self.assertIsNone(score([], [("A", T)]).precision)
        self.assertIsNone(score([("A", T)], []).recall)

    def test_invalid_inputs(self):
        with self.assertRaises(ValueError):
            score([("A", T.replace(tzinfo=None))], [])
        with self.assertRaises(ValueError):
            score([], [("A", T)] * 2)
        with self.assertRaises(ValueError):
            score([], [], latest=73 * H)
        with self.assertRaises(ValueError):
            score([("", T)], [])
