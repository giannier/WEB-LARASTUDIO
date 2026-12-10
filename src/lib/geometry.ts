/**
 * Brand geometry helpers: everything diagonal is cut at --brand-angle (PLAN 3.3).
 * Used server-side (SVG covers) and client-side (clip-path wipes).
 */
import { brandAngleDeg } from './motion/tokens';

/** cot(brand angle): horizontal run per unit of rise along the brand diagonal (~0.78). */
export const brandCot = 1 / Math.tan((brandAngleDeg * Math.PI) / 180);

/** Horizontal run of a brand-angle diagonal that rises `height` units. */
export const slantRun = (height: number): number => height * brandCot;

const round = (n: number) => Number(n.toFixed(2));

/** SVG `points` for a parallelogram leaning right at the brand angle. */
export function slantedBar(x: number, yTop: number, yBottom: number, width: number): string {
  const run = slantRun(yBottom - yTop);
  return [
    [x, yBottom],
    [x + run, yTop],
    [x + run + width, yTop],
    [x + width, yBottom],
  ]
    .map(([px, py]) => `${round(px)},${round(py)}`)
    .join(' ');
}

/**
 * clip-path polygon (px) for a band whose two edges are brand-angle diagonals.
 * `from` / `to` are edge progress values in [0, 1]: 0 = edge fully off the left side,
 * 1 = edge fully off the right side. (0, 0) hidden left, (0, 1) covered, (1, 1) hidden right.
 */
export function wipePolygon(width: number, height: number, from: number, to: number): string {
  const skew = slantRun(height);
  const edge = (progress: number) => -skew + progress * (width + skew);
  const left = round(edge(from));
  const right = round(edge(to));
  return `polygon(${left}px ${height}px, ${round(left + skew)}px 0px, ${round(right + skew)}px 0px, ${right}px ${height}px)`;
}
