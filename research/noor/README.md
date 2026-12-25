# Was the warning early enough?

[Paper at Materials Research Forum](https://mrforum.com/product/9781644904091-28/) · [Slides (PDF)](https://www.meriemlmoubariki.pro/images/projects/ICEF26_Technical_Professional.pptx.pdf) · [Research portfolio](https://www.meriemlmoubariki.pro/#record)

At a solar plant, an accurate alert can still arrive too late to schedule a repair. My [Noor Ouarzazate study](https://doi.org/10.21741/9781644904091-28) examines equipment failure prediction and maintenance scheduling. This example isolates one evaluation question. How many failures did the system flag with two to three days of notice?

## Run the example

The [Python implementation](./lead_time.py) uses **synthetic events**. The plant logs and trained model are outside the scope of this example. Its precision and recall are independent of the accuracy reported in the paper.

From the profile repository root, use Python 3.10 or newer. The example only uses the standard library.

```sh
cd research/noor
python3 lead_time.py
python3 -m unittest -v
```

## Follow a warning

![Synthetic example. The filled circles at 60 and 72 hours fall in the target window. A diamond marks the late warning at 12 hours.](../../assets/warning-window.svg)

The chart aligns all three failures at zero. Read it from left to right as time runs out. The hollow circle marks a repeated alert for mirror A.

Table times are hours since the start of the example. Each row represents a different heliostat, a mirror that tracks the sun.

| Mirror | Alerts | Failure | Outcome |
| --- | --- | --- | --- |
| A | 40, 44 | 100 | The first alert gives 60 hours of notice. The second repeats it. |
| B | 88 | 100 | The crew has only 12 hours of notice. The warning misses the target window. |
| C | 50 | 122 | Exactly 72 hours counts because the window includes both endpoints. |

Two of four alerts earn credit (**50% precision**). Two of three failures have a qualifying warning (**66.7% recall**). Counting both alerts for A would inflate the result.

The scorer sorts timestamps in UTC and groups events by asset. A failure closes that asset’s operating interval. Only the first eligible alert in each interval counts. The [tests](./test_lead_time.py) cover repeated failures, duplicate alerts, time zones and both time boundaries.

For field data, first check that each failure has a full lookback period and each alert has a full follow-up period. A recording that ends soon after an alert can leave the outcome unknown. This example assumes complete observation.

## Publication

Meriem Lmoubariki (2026). [Failure prediction and maintenance scheduling at Noor Ouarzazate](https://doi.org/10.21741/9781644904091-28). *Materials Research Proceedings*, 64, 224–231. [Energy Futures proceedings](https://mrforum.com/product/icef2026/).

[Back to my profile](https://github.com/myriamlmiii)
