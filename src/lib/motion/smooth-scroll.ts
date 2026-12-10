/**
 * Lenis smooth scroll, one instance per page.
 *
 * - Driven by its own requestAnimationFrame loop until GSAP is present; once a page loads
 *   GSAP (see ./gsap.ts) the loop is handed to gsap.ticker so there is a single RAF and
 *   ScrollTrigger updates on every Lenis frame.
 * - Disabled under prefers-reduced-motion and on touch / coarse pointers (native feel).
 * - Created on astro:page-load and destroyed on astro:before-swap (BaseLayout script).
 */
import Lenis from 'lenis';
import { prefersReducedMotion } from './reduced-motion';

type TickFn = (time: number) => void;

interface TickerBridge {
  ticker: { add(fn: TickFn): void; remove(fn: TickFn): void; lagSmoothing(threshold: number): void };
  update: () => void;
}

let lenis: Lenis | null = null;
let rafId = 0;
let tick: TickFn | null = null;
let bridge: TickerBridge | null = null;

function shouldSmooth(): boolean {
  return !prefersReducedMotion() && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function startDriver(): void {
  if (!lenis) return;
  if (bridge) {
    tick = (time) => lenis?.raf(time * 1000);
    bridge.ticker.add(tick);
    return;
  }
  const loop = (time: number) => {
    lenis?.raf(time);
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);
}

function stopDriver(): void {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  if (tick && bridge) bridge.ticker.remove(tick);
  tick = null;
}

export function startSmoothScroll(): Lenis | null {
  if (lenis || !shouldSmooth()) return lenis;
  lenis = new Lenis({ autoRaf: false, anchors: true });
  if (bridge) lenis.on('scroll', bridge.update);
  if (document.documentElement.classList.contains('is-preloading')) lenis.stop();
  startDriver();
  return lenis;
}

export function stopSmoothScroll(): void {
  stopDriver();
  lenis?.destroy();
  lenis = null;
}

export function getLenis(): Lenis | null {
  return lenis;
}

/** Hand the Lenis loop to GSAP's ticker. Idempotent; safe before or after startSmoothScroll. */
export function connectTicker(next: TickerBridge): void {
  if (bridge) return;
  bridge = next;
  bridge.ticker.lagSmoothing(0);
  if (lenis) {
    stopDriver();
    lenis.on('scroll', bridge.update);
    startDriver();
  }
}
