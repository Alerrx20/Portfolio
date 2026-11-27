import { useEffect, useRef } from 'react';

export interface Vec2 {
  x: number;
  y: number;
}

export interface CardPhysicsOptions {
  /**
   * Max rotation (deg) when the pointer is at the edge of the hit area.
   * Positive: the card "presses" away from the pointer.
   * Negative: the card turns to face the pointer.
   */
  strength?: Vec2;
  /** Resting pose (deg) when the pointer is away. */
  rest?: Vec2;
  /** Spring pull towards the target (0–1). Higher = snappier. */
  stiffness?: number;
  /** Velocity kept each frame (0–1). Lower = less overshoot. */
  damping?: number;
}

const CHANNELS = ['rx', 'ry', 'nx', 'ny', 'px', 'py', 'hover'] as const;
type Channel = (typeof CHANNELS)[number];
type State = Record<Channel, number>;

const EPSILON = 0.001;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Spring-based card tilt shared by every card in the portfolio.
 *
 * - Rotation is written inline on the tilt element.
 * - Pointer state is exposed as CSS variables on the root, so any layer
 *   (foil, glare, parallax art, ambient glow) can react from CSS alone:
 *     --nx, --ny   pointer position, -1..1 (0 = centre)
 *     --px, --py   pointer position, 0..100 (for gradients)
 *     --hover      0..1, eases in/out with the pointer
 * - The animation loop only runs while the spring is moving.
 */
export function useCardPhysics<
  R extends HTMLElement = HTMLDivElement,
  T extends HTMLElement = HTMLDivElement,
>({
  strength = { x: 12, y: 12 },
  rest = { x: 0, y: 0 },
  stiffness = 0.09,
  damping = 0.78,
}: CardPhysicsOptions = {}) {
  const rootRef = useRef<R>(null);
  const tiltRef = useRef<T>(null);

  const { x: sx, y: sy } = strength;
  const { x: restX, y: restY } = rest;

  useEffect(() => {
    const root = rootRef.current;
    const tilt = tiltRef.current;
    if (!root || !tilt) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const restState = (): State => ({
      rx: restX, ry: restY, nx: 0, ny: 0, px: 50, py: 50, hover: 0,
    });
    const target = restState();
    const current = restState();
    const velocity: State = { rx: 0, ry: 0, nx: 0, ny: 0, px: 0, py: 0, hover: 0 };
    let frame = 0;

    const write = () => {
      tilt.style.transform =
        `rotateX(${current.rx.toFixed(3)}deg) rotateY(${current.ry.toFixed(3)}deg)`;
      const s = root.style;
      s.setProperty('--nx', current.nx.toFixed(4));
      s.setProperty('--ny', current.ny.toFixed(4));
      s.setProperty('--px', current.px.toFixed(2));
      s.setProperty('--py', current.py.toFixed(2));
      s.setProperty('--hover', current.hover.toFixed(4));
    };

    const step = () => {
      let moving = false;
      for (const k of CHANNELS) {
        velocity[k] = (velocity[k] + (target[k] - current[k]) * stiffness) * damping;
        current[k] += velocity[k];
        if (Math.abs(velocity[k]) < EPSILON && Math.abs(target[k] - current[k]) < EPSILON) {
          current[k] = target[k];
          velocity[k] = 0;
        } else {
          moving = true;
        }
      }
      write();
      frame = moving ? requestAnimationFrame(step) : 0;
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      if (reducedMotion.matches) return;
      const r = root.getBoundingClientRect();
      const fx = clamp01((e.clientX - r.left) / r.width);
      const fy = clamp01((e.clientY - r.top) / r.height);
      const nx = fx * 2 - 1;
      const ny = fy * 2 - 1;

      target.rx = restX - ny * sx;
      target.ry = restY + nx * sy;
      target.nx = nx;
      target.ny = ny;
      target.px = fx * 100;
      target.py = fy * 100;
      target.hover = 1;
      kick();
    };

    const onLeave = () => {
      // Keep px/py so the foil fades out where the pointer left.
      target.rx = restX;
      target.ry = restY;
      target.nx = 0;
      target.ny = 0;
      target.hover = 0;
      kick();
    };

    write();
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
    };
  }, [sx, sy, restX, restY, stiffness, damping]);

  return { rootRef, tiltRef };
}
