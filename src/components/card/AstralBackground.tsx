import { useId, useMemo } from 'react';
import { generateSky, SKY_H, SKY_W, type ClearZone } from './astralSky';
import './AstralBackground.css';

interface Props {
  /** Same seed → same sky. Use something stable, like the skill id. */
  seed: string;
  /** Areas kept free of stars so text and logo stay legible (100×160 units). */
  clearZones?: ClearZone[];
  /** Centre of the sacred-geometry rings (100×160 units). */
  focus?: { x: number; y: number };
}

/**
 * Layered "astral plane" background, each layer at its own depth:
 * nebula → stars → sacred geometry → constellations → glints, plus
 * iridescent energy on the lower edges. Colours come from --rc / --rc-rgb.
 *
 * The nebula is CSS for now; set --astral-texture: url(...) on any ancestor
 * to blend a real nebula image on top of it.
 */
const NO_ZONES: ClearZone[] = [];
const DEFAULT_FOCUS = { x: 50, y: 53 };

export function AstralBackground({ seed, clearZones = NO_ZONES, focus = DEFAULT_FOCUS }: Props) {
  const sky = useMemo(() => generateSky(seed, clearZones), [seed, clearZones]);
  // SVG ids must be unique per card and valid inside url(#...).
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const viewBox = `0 0 ${SKY_W} ${SKY_H}`;

  const ticks = Array.from({ length: 36 }, (_, i) => {
    const a = (i * Math.PI) / 18;
    const r1 = 35;
    const r2 = i % 3 === 0 ? 37.5 : 36.3;
    return `M${focus.x + Math.cos(a) * r1} ${focus.y + Math.sin(a) * r1}L${focus.x + Math.cos(a) * r2} ${focus.y + Math.sin(a) * r2}`;
  }).join('');

  return (
    <div className="astral" aria-hidden="true">
      <div className="astral-nebula" />

      <svg className="astral-layer astral-stars" viewBox={viewBox} preserveAspectRatio="none">
        {sky.stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o} />
        ))}
      </svg>

      <svg className="astral-layer astral-geometry" viewBox={viewBox} preserveAspectRatio="none" fill="none">
        <circle cx={focus.x} cy={focus.y} r="28" />
        <circle cx={focus.x} cy={focus.y} r="35" />
        <path d={ticks} />
        <circle cx={focus.x} cy={focus.y} r="44" strokeDasharray="14 6 2 6" opacity="0.6" />
        {/* Cardinal diamonds */}
        {[0, 90, 180, 270].map((deg) => {
          const a = (deg * Math.PI) / 180;
          const x = focus.x + Math.cos(a) * 44;
          const y = focus.y + Math.sin(a) * 44;
          return <path key={deg} d={`M${x} ${y - 1.6}L${x + 1.6} ${y}L${x} ${y + 1.6}L${x - 1.6} ${y}Z`} className="astral-fill" />;
        })}
      </svg>

      <svg className="astral-layer astral-constellations" viewBox={viewBox} preserveAspectRatio="none" fill="none">
        {sky.constellations.map((c, i) => (
          <g key={i}>
            <polyline points={c.points.map((p) => `${p.x},${p.y}`).join(' ')} />
            {c.points.map((p, j) => (
              <circle key={j} cx={p.x} cy={p.y} r={j === 0 ? 0.9 : 0.6} className="astral-node" />
            ))}
          </g>
        ))}
      </svg>

      {/* Darkens behind the text panels so they always read well */}
      <div className="astral-vignette" />

      <svg className="astral-layer astral-bolts" viewBox={viewBox} preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id={`${uid}-iris`} x1="0" y1={SKY_H} x2="0" y2={SKY_H - 75} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ff7a3c" />
            <stop offset="0.25" stopColor="#3cff9e" />
            <stop offset="0.5" stopColor="#3cc8ff" />
            <stop offset="0.75" stopColor="#8a5cff" />
            <stop offset="1" stopColor="#8a5cff" stopOpacity="0" />
          </linearGradient>
          <filter id={`${uid}-glow`} x="-50%" y="-10%" width="200%" height="120%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>
        {sky.bolts.map((b) => (
          <g key={b.side} stroke={`url(#${uid}-iris)`}>
            <path d={b.d} strokeWidth="2.4" filter={`url(#${uid}-glow)`} opacity="0.8" />
            <path d={b.d} strokeWidth="0.5" />
          </g>
        ))}
      </svg>

      <svg className="astral-layer astral-glints" viewBox={viewBox} preserveAspectRatio="none">
        {sky.glints.map((g, i) => (
          <path
            key={i}
            d={`M${g.x} ${g.y - g.s}Q${g.x} ${g.y} ${g.x + g.s} ${g.y}Q${g.x} ${g.y} ${g.x} ${g.y + g.s}Q${g.x} ${g.y} ${g.x - g.s} ${g.y}Q${g.x} ${g.y} ${g.x} ${g.y - g.s}Z`}
            style={{ animationDelay: `${-g.delay}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
