"""Score early warnings on a complete observation period with known failures.

Each event is an (asset ID, timestamp) pair. Timestamps must include a UTC
offset. An alert is eligible only for the next failure of the same asset.
"""

from collections import defaultdict
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from typing import Iterable

Event = tuple[str, datetime]


@dataclass(frozen=True)
class Report:
    leads: tuple[timedelta, ...]
    unmatched_alerts: int
    missed_failures: int

    @property
    def precision(self) -> float | None:
        total = len(self.leads) + self.unmatched_alerts
        return len(self.leads) / total if total else None

    @property
    def recall(self) -> float | None:
        total = len(self.leads) + self.missed_failures
        return len(self.leads) / total if total else None


def _group(events: Iterable[Event]) -> dict[str, list[datetime]]:
    groups = defaultdict(list)
    for asset, time in events:
        if not asset.strip() or time.utcoffset() is None:
            raise ValueError("Expected an asset identifier and an offset-aware time")
        groups[asset].append(time.astimezone(timezone.utc))
    return {asset: sorted(times) for asset, times in groups.items()}


def score(alerts: Iterable[Event], failures: Iterable[Event], *,
          earliest: timedelta = timedelta(hours=72),
          latest: timedelta = timedelta(hours=48)) -> Report:
    """Credit the first in-window alert per failure, including both boundaries."""
    if not earliest >= latest > timedelta(0):
        raise ValueError("Require earliest >= latest > 0 in time before failure")
    alarms = _group(alerts)
    breakdowns = _group(failures)
    leads = []
    for asset in sorted(breakdowns):
        times = breakdowns[asset]
        if len(times) != len(set(times)):
            raise ValueError("Duplicate failure timestamp on the same asset")
        candidates = alarms.get(asset, [])
        cursor = 0
        for failure in times:
            matched = False
            # A breakdown closes the operating interval. An alarm at the
            # failure instant cannot warn about the next operating interval.
            while cursor < len(candidates) and candidates[cursor] <= failure:
                lead = failure - candidates[cursor]
                if not matched and latest <= lead <= earliest:
                    leads.append(lead)
                    matched = True
                cursor += 1
    return Report(tuple(leads),
                  sum(map(len, alarms.values())) - len(leads),
                  sum(map(len, breakdowns.values())) - len(leads))


if __name__ == "__main__":
    # Synthetic times in hours after the start of an observation period.
    start = datetime(2026, 1, 1, tzinfo=timezone.utc)

    def at(hour: int) -> datetime:
        return start + timedelta(hours=hour)

    alerts = [("A", at(40)), ("A", at(44)), ("B", at(88)), ("C", at(50))]
    failures = [("A", at(100)), ("B", at(100)), ("C", at(122))]
    report = score(alerts, failures)
    print("Matched leads (hours)", [t.total_seconds() / 3600 for t in report.leads])
    print(f"Precision {report.precision:.1%}  Recall {report.recall:.1%}")
