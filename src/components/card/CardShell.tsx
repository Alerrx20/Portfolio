import type { CSSProperties, ReactNode } from 'react';
import { useCardPhysics, type CardPhysicsOptions } from './useCardPhysics';
import './CardShell.css';

interface CardShellProps {
  /** Card face. Everything here tilts in 3D. */
  children: ReactNode;
  /** Layers around the card that must NOT tilt (ambient glow, rings, lights). */
  outside?: ReactNode;
  /** Root class. The root is also the pointer hit area. */
  className?: string;
  style?: CSSProperties;
  tiltClassName?: string;
  /** Optional wrapper between root and tilt, e.g. an idle float animation. */
  floatClassName?: string;
  physics?: CardPhysicsOptions;
}

const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');

export function CardShell({
  children,
  outside,
  className,
  style,
  tiltClassName,
  floatClassName,
  physics,
}: CardShellProps) {
  const { rootRef, tiltRef } = useCardPhysics(physics);

  const tilt = (
    <div ref={tiltRef} className={cx('card-shell__tilt', tiltClassName)}>
      {children}
    </div>
  );

  return (
    <div ref={rootRef} className={cx('card-shell', className)} style={style}>
      {outside}
      {floatClassName ? <div className={floatClassName}>{tilt}</div> : tilt}
    </div>
  );
}
