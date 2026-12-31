# When five moves cost less than four

A coverage planner assigns costs to the cells of a floor map. If a robot can move diagonally, the route with the fewest steps can be longer. I proposed a fix for this in [PythonRobotics #1563](https://github.com/AtsushiSakai/PythonRobotics/pull/1563).

![Two routes from the top left to the middle of the bottom row. Four diagonals cost 5.657. Four straight steps and one diagonal cost 5.414.](routes.svg)

Coordinates are zero-based (row, column). Start at (0, 0) and finish at (4, 2). Block (2, 1), (3, 1) and (3, 2). One straight step costs 1 and a diagonal costs √2.

| Route | Cells after the start | Cost |
| --- | --- | ---: |
| Four moves | (1, 1), (2, 2), (3, 3), (4, 2) | 5.657 |
| Five moves | (1, 0), (2, 0), (3, 0), (4, 1), (4, 2) | 5.414 |

The original transform rejected the spelling `euclidean`. With its older spelling, the distance calculation visited cells in queue order and missed the cheaper detour. The proposed change expands the lowest accumulated cost first. The diagram illustrates costs for one destination. The planner uses them later to choose a coverage order.

## Reproduce 2,136 comparisons

The [verification script](verify_wavefront.py) builds a graph independently of the planner. It enumerates neighboring cells, measures the distance to each obstacle directly and uses SciPy's graph solver for the reference costs. It compares every cell, including unreachable ones, at absolute and relative tolerances of 1e-12.

Run from this profile repository's root with Python 3.13, NumPy, SciPy, Matplotlib and Git. The commands fetch the proposed code at a fixed revision. Inspect the [change](https://github.com/AtsushiSakai/PythonRobotics/pull/1563/files) before running it.

```sh
checkout=$(mktemp -d)
git -C "$checkout" init -q
git -C "$checkout" fetch --depth 1 https://github.com/myriamlmiii/PythonRobotics.git \
  d2ab8712da7e27502d27df3a0a29a9843e60e7db
git -C "$checkout" checkout --detach FETCH_HEAD
PYTHONPATH="$checkout" MPLBACKEND=Agg python3 research/wavefront/verify_wavefront.py
```

The local run matched on **2,136 cost fields across 356 maps**. It covered every 3×3 layout with a free upper-left cell and 100 seeded 5×7 maps. Each map had six checks, combining two distance metrics with an unweighted run and two weighted runs. An assertion reports the first mismatch.

This simulation uses the example's eight-neighbor rule, which permits diagonal motion past an obstacle corner. It does not model robot width, turning radius, real sensors or collision clearance. The code and checks were developed with AI assistance.
