/**
 * Motion tokens for JS animation libraries (Motion, GSAP).
 * Mirror of the motion section in src/styles/tokens.css — keep both in sync.
 */

/** Cubic-bezier control points, usable directly as a Motion `ease` value. */
export const easing = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;

/** CSS strings, for GSAP (CustomEase) or inline styles. */
export const easingCss = {
  out: 'cubic-bezier(0.23, 1, 0.32, 1)',
  inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
} as const;

/** Durations in milliseconds (CSS: --duration-*). */
export const durationMs = {
  instant: 150,
  fast: 250,
  base: 300,
  slow: 600,
  slower: 900,
} as const;

/** Durations in seconds, as expected by Motion and GSAP. */
export const duration = {
  instant: durationMs.instant / 1000,
  fast: durationMs.fast / 1000,
  base: durationMs.base / 1000,
  slow: durationMs.slow / 1000,
  slower: durationMs.slower / 1000,
} as const;

/** Entrance scale: never animate from scale(0) (PLAN section 4). */
export const enterScale = 0.96;

/** Press feedback scale for buttons (:active). */
export const pressScale = 0.97;

/** Brand diagonal in degrees (CSS: --brand-angle). TODO: measure on the official SVG. */
export const brandAngleDeg = 52;

export type DurationToken = keyof typeof duration;
export type EasingToken = keyof typeof easing;
