/**
 * Page lifecycle for scripts under Astro's <ClientRouter />.
 *
 * Module scripts run once per session, but pages are swapped in and out. `onPage` runs
 * `setup` on every `astro:page-load` (initial load included) and its returned cleanup on
 * `astro:before-swap`, so listeners, observers and ScrollTriggers never leak or duplicate.
 * `setup` should return early (undefined) when its elements are not on the current page.
 */
export type Cleanup = () => void;

export function onPage(setup: () => Cleanup | void): void {
  let cleanup: Cleanup | void;
  const run = () => {
    cleanup?.();
    cleanup = setup();
  };
  const dispose = () => {
    cleanup?.();
    cleanup = undefined;
  };
  document.addEventListener('astro:page-load', run);
  document.addEventListener('astro:before-swap', dispose);
}

/** True on devices with a precise pointer that can hover (desktop mouse / trackpad). */
export function hasFinePointer(): boolean {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}
