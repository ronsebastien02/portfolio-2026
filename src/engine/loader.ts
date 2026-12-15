// First-load film leader sequence: follows real font + above-the-fold image readiness,
// capped tightly so mobile LCP stays fast and desktop feels razor-intentional.
import { gsap } from 'gsap';
import { ease, isMobile, prefersReducedMotion } from './env';

let format = (p: number) => {
  const frames = Math.round((p / 100) * 24);
  return `00:00:${String(frames).padStart(2, '0')}`;
};
export const setLoaderFormat = (fn: (p: number) => string) => {
  format = fn;
};

let exit: ((root: HTMLElement) => gsap.core.Timeline) | null = null;
export const setLoaderExit = (fn: (root: HTMLElement) => gsap.core.Timeline) => {
  exit = fn;
};

const MIN = 0.22;
const MAX = 0.55;

function criticalAssets(): Promise<unknown>[] {
  return [document.fonts.ready];
}

export async function runLoader(): Promise<void> {
  const root = document.getElementById('loader');
  if (!root) return;

  if (isMobile()) {
    return finish(root);
  }

  if (prefersReducedMotion()) {
    await Promise.race([Promise.all(criticalAssets()), wait(MAX)]);
    await gsap.to(root, { autoAlpha: 0, duration: 0.2 });
    return finish(root);
  }

  const count = root.querySelector<HTMLElement>('[data-loader-count]');
  const bar = root.querySelector<HTMLElement>('[data-loader-bar]');
  const tasks = criticalAssets();
  let done = 0;
  const shown = { v: 0 };
  const target = { v: 0 };
  tasks.forEach((t) =>
    t.then(() => {
      done++;
      target.v = (done / tasks.length) * 100;
    })
  );
  const start = performance.now();

  await new Promise<void>((resolve) => {
    const tick = () => {
      const elapsed = (performance.now() - start) / 1000;
      const timeCap = Math.min(100, (elapsed / MIN) * 100);
      const goal = elapsed > MAX ? 100 : Math.min(target.v, timeCap);
      shown.v += (goal - shown.v) * 0.18;
      if (goal === 100 && shown.v > 98.8) shown.v = 100;
      if (count) count.textContent = format(shown.v);
      if (bar) bar.style.transform = `scaleX(${shown.v / 100})`;
      if (shown.v === 100) {
        gsap.ticker.remove(tick);
        resolve();
      }
    };
    gsap.ticker.add(tick);
  });

  if (exit) {
    await exit(root);
    return finish(root);
  }

  await gsap
    .timeline()
    .to(root.querySelectorAll('[data-loader-out]'), {
      yPercent: -110,
      duration: 0.24,
      ease: ease.inOut,
      stagger: 0.02,
    })
    .to(
      root,
      { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.34, ease: ease.inOut },
      '-=0.14'
    );

  finish(root);
}

function finish(root: HTMLElement) {
  root.hidden = true;
  document.documentElement.classList.add('is-loaded');
}

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));
