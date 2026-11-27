import { useEffect, useId, useRef } from 'react';
import './Signature.css';

/**
 * Handwritten "Ale Real" signature: script font + a flourish stroke.
 * It writes itself left to right the first time it scrolls into view.
 */
export function Signature({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const gradientId = `${useId().replace(/[^a-zA-Z0-9_-]/g, '')}-sig-gold`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('is-signed');
        observer.disconnect();
      }
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className={`signature ${className}`}
      viewBox="0 0 240 90"
      role="img"
      aria-label="Alejandro Real"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1c4" />
          <stop offset="0.45" stopColor="#e8c46a" />
          <stop offset="1" stopColor="#a8792a" />
        </linearGradient>
      </defs>
      <g className="signature-ink">
        <text x="6" y="58" fill={`url(#${gradientId})`} className="signature-text">
          Ale Real
        </text>
        {/* Flourish under the name, like a real signature */}
        <path
          d="M14 70 C58 60 120 76 168 64 S222 46 232 38"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
