"""Check the PythonRobotics coverage transform against explicit grid graphs."""
from itertools import product
from math import dist

import numpy as np
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra

from PathPlanning.WavefrontCPP import wavefront_coverage_path_planner as planner


def maps():
    """All 3x3 maps with a free upper-left cell, then 100 rectangular maps."""
    for bits in product((0, 1), repeat=8):
        yield np.array((0, *bits)).reshape(3, 3), (0, 0)

    rng = np.random.default_rng(314159)
    for _ in range(100):
        grid = (rng.random((5, 7)) < 0.25).astype(int)
        source = (int(rng.integers(5)), int(rng.integers(7)))
        grid[source] = 0
        yield grid, source


def chessboard(a, b):
    return max(abs(a[0] - b[0]), abs(a[1] - b[1]))


def reference(grid, source, metric, weight):
    """Construct every edge explicitly. Use brute force for obstacle distances."""
    cells = list(np.ndindex(grid.shape))
    walls = [p for p in cells if grid[p]]
    free = [(idx, p) for idx, p in enumerate(cells) if not grid[p]]
    distance = dist if metric == "euclidean" else chessboard
    graph = np.zeros((len(cells), len(cells)))
    for i, p in free:
        clearance = min((distance(p, wall) for wall in walls), default=0)
        for j, q in free:
            if chessboard(p, q) == 1:
                graph[i, j] = distance(p, q) + weight * clearance
    costs = dijkstra(csr_matrix(graph), directed=True, indices=cells.index(source))
    return costs.reshape(grid.shape)


def verify():
    comparisons = 0
    for number, (grid, source) in enumerate(maps(), 1):
        for metric in ("euclidean", "chessboard"):
            for mode, alpha in (("distance", 0.0), ("path", 0.01), ("path", 2.0)):
                expected = reference(grid, source, metric, alpha)
                actual = planner.transform(grid, source, metric, mode, alpha)
                np.testing.assert_allclose(
                    actual, expected, atol=1e-12, rtol=1e-12, equal_nan=False,
                    err_msg=f"Map {number}, {source=}, {metric=}, {mode=}, {alpha=}\n{grid}",
                )
                comparisons += 1
    print(f"{comparisons:,} cost fields matched across {number} maps.")


if __name__ == "__main__":
    verify()
