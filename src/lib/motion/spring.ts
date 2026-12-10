/**
 * 2D spring follower built on Motion's vanilla `springValue` — the same spring engine as
 * the React `useSpring` hook, without shipping React (~64 KB gzip) to the home page.
 */
import { motionValue, springValue } from 'motion';

export interface SpringOptions {
  stiffness: number;
  damping: number;
  mass: number;
}

export interface Spring2D {
  set(x: number, y: number): void;
  jump(x: number, y: number): void;
  destroy(): void;
}

/** Calls `render(x, y)` every frame the spring moves (write transforms there). */
export function createSpring2D(options: SpringOptions, render: (x: number, y: number) => void): Spring2D {
  const targetX = motionValue(0);
  const targetY = motionValue(0);
  const x = springValue(targetX, options);
  const y = springValue(targetY, options);
  const draw = () => render(x.get(), y.get());
  const offX = x.on('change', draw);
  const offY = y.on('change', draw);

  return {
    set(nextX, nextY) {
      targetX.set(nextX);
      targetY.set(nextY);
    },
    jump(nextX, nextY) {
      targetX.jump(nextX);
      targetY.jump(nextY);
      x.jump(nextX);
      y.jump(nextY);
      draw();
    },
    destroy() {
      offX();
      offY();
      x.destroy();
      y.destroy();
      targetX.destroy();
      targetY.destroy();
    },
  };
}
