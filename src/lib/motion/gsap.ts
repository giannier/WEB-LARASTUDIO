/**
 * GSAP + ScrollTrigger entry point. Import from here (never from 'gsap' directly) so the
 * plugin is registered once, Lenis is bridged to gsap.ticker, and triggers are refreshed
 * after every page swap. Only pages whose components import this module ship GSAP.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { connectTicker } from './smooth-scroll';

gsap.registerPlugin(ScrollTrigger);
connectTicker({ ticker: gsap.ticker, update: ScrollTrigger.update });

// Recalculate once every component on the page has created its triggers.
document.addEventListener('astro:page-load', () => requestAnimationFrame(() => ScrollTrigger.refresh()));
// Safety net: components revert their own triggers on before-swap; kill anything left over.
document.addEventListener('astro:after-swap', () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill()));
document.fonts?.ready.then(() => ScrollTrigger.refresh());

export { gsap, ScrollTrigger };
