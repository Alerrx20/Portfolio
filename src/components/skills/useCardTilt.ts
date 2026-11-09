import { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';

export function useCardTilt(maxRotate = 14) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const holoRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const setRX = useRef<gsap.QuickToFunc | null>(null);
  const setRY = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    setRX.current = gsap.quickTo(el, 'rotateX', { duration: 0.35, ease: 'power2.out' });
    setRY.current = gsap.quickTo(el, 'rotateY', { duration: 0.35, ease: 'power2.out' });
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);

    setRX.current?.(-dy * maxRotate);
    setRY.current?.(dx * maxRotate);

    // Holographic sheen position
    if (holoRef.current) {
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      holoRef.current.style.setProperty('--hx', `${px}%`);
      holoRef.current.style.setProperty('--hy', `${py}%`);
      gsap.to(holoRef.current, { opacity: 0.65, duration: 0.3 });
    }

    // Ambient glow follows cursor
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: dx * 20,
        y: dy * 20,
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  }, [maxRotate]);

  const onMouseLeave = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;

    gsap.to(el, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: 'elastic.out(1, 0.6)',
    });

    if (holoRef.current) {
      gsap.to(holoRef.current, { opacity: 0, duration: 0.4 });
    }
    if (glowRef.current) {
      gsap.to(glowRef.current, { x: 0, y: 0, duration: 0.5, ease: 'power2.out' });
    }
  }, []);

  return { wrapRef, holoRef, glowRef, onMouseMove, onMouseLeave };
}
