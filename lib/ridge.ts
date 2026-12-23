/** Shape of the hero's ridge: turns the year's dollar rate into a curve. */

/** The ridge is drawn in a 1000 × 300 box; the data spans from START to END and the rest is slope. */
const WIDTH = 1000;
const HEIGHT = 300;
const START = 40;
const END = 900;

/** Fraction of the box used by the lowest and highest values, so the ridge never touches the edges. */
const BASE = 0.12;
const RANGE = 0.52;

/** One point in every STEP goes into the path: the eye can't tell and the page weighs less. */
const STEP = 3;

/** Average of each value with its three neighbors on each side: a ridge, not a saw. */
function smooth(values: readonly number[], reach = 3): number[] {
  return values.map((_, i) => {
    const near = values.slice(Math.max(0, i - reach), i + reach + 1);
    return near.reduce((sum, value) => sum + value, 0) / near.length;
  });
}

/** Height of the ridge at each value, from 0 (bottom) to 1 (top of the box). */
export function ridgeHeights(values: readonly number[]): number[] {
  const low = Math.min(...values);
  const span = Math.max(...values) - low || 1;
  return smooth(values).map((value) => BASE + (RANGE * (value - low)) / span);
}

type Point = readonly [x: number, y: number];

/** SVG path through the heights, with rounded joins (Catmull-Rom) and a slope down to the right edge. */
export function ridgePath(heights: readonly number[]): string {
  const last = heights.length - 1;
  const points: Point[] = [];
  for (let i = 0; i < last; i += STEP) {
    points.push([START + (i / last) * (END - START), HEIGHT - heights[i] * HEIGHT]);
  }
  points.push([END, HEIGHT - heights[last] * HEIGHT]);

  const format = (...numbers: number[]) => numbers.map((n) => n.toFixed(1)).join(",");
  let path = `M0,${HEIGHT} V${format(points[0][1])} L${format(...points[0])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const from = points[i];
    const to = points[i + 1];
    const before = points[i - 1] ?? from;
    const after = points[i + 2] ?? to;
    path += ` C${format(
      from[0] + (to[0] - before[0]) / 6,
      from[1] + (to[1] - before[1]) / 6,
      to[0] - (after[0] - from[0]) / 6,
      to[1] - (after[1] - from[1]) / 6,
    )} ${format(...to)}`;
  }

  const y = points[points.length - 1][1];
  return `${path} C${format(END + 22, y, END + 50, y + 34, WIDTH, y + 46)} V${HEIGHT}Z`;
}

/** Horizontal position of a day, in % of the width. It matches where the path draws it. */
export function ridgeX(index: number, last: number): number {
  return (START + (last ? index / last : 1) * (END - START)) / (WIDTH / 100);
}
