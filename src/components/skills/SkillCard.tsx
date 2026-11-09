import { useRef } from 'react';
import { useCardTilt } from './useCardTilt';
import { getTechLogo } from './TechLogos';
import { RARITY_CONFIG, type SkillData } from './rarityConfig';

interface Props {
  skill: SkillData;
  index: number;
}

export function SkillCard({ skill, index }: Props) {
  const { wrapRef, holoRef, glowRef, onMouseMove, onMouseLeave } = useCardTilt(13);
  const barRefs = useRef<HTMLDivElement[]>([]);
  const cfg = RARITY_CONFIG[skill.rarity];

  return (
    <div
      className={`sc-wrap sc-wrap--${skill.rarity}`}
      style={{
        '--rc': cfg.color,
        '--rc-rgb': cfg.colorRgb,
        '--rc-glow': cfg.glow,
        '--rc-glow-s': cfg.glowStrong,
        '--rc-aura': cfg.aura,
      } as React.CSSProperties}
    >
      {/* Ambient glow behind card */}
      <div className="sc-ambient" ref={glowRef} />

      {/* Rotating border ring (outside card face) */}
      <div className="sc-border-ring" />

      {/* Static inner border */}
      <div className="sc-border-static" />

      {/* Float layer (CSS) — isolated from GSAP tilt target */}
      <div className={`sc-floater sc-floater--${skill.rarity}`}>

      {/* 3D tilt container */}
      <div
        className="sc-tilt"
        ref={wrapRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
        {/* Card face */}
        <div className="sc-face">

          {/* Layer 1: background texture */}
          <div className="sc-bg" />

          {/* Layer 2: noise overlay */}
          <div className="sc-noise" />

          {/* Layer 3: holographic foil (mouse-driven) */}
          <div className="sc-holo" ref={holoRef} />

          {/* Layer 4: edge vignette */}
          <div className="sc-vignette" />

          {/* Corner runes */}
          <Corner pos="tl" />
          <Corner pos="tr" />
          <Corner pos="bl" />
          <Corner pos="br" />

          {/* Scan line */}
          <div className="sc-scanline" />

          {/* ── CONTENT ── */}

          {/* Header row */}
          <div className="sc-header">
            <span className="sc-id">#{String(index + 1).padStart(3, '0')}</span>
            <span className={`sc-badge sc-badge--${skill.rarity}`}>
              <span className="sc-badge-symbol">{cfg.symbol}</span>
              {cfg.label}
            </span>
          </div>

          {/* Logo zone */}
          <div className="sc-logo-zone">
            <div className="sc-logo-aura" />
            <div className="sc-logo-ring" />
            <div className="sc-logo-icon">
              {getTechLogo(skill.id, 48)}
            </div>
          </div>

          {/* Info block */}
          <div className="sc-info">
            <div className="sc-category">{skill.category}</div>
            <div className="sc-sep">
              <div className="sc-sep-line" />
              <div className="sc-sep-dot" />
              <div className="sc-sep-line" />
            </div>
            <div className="sc-title">{skill.title}</div>

            {/* Stats */}
            <div className="sc-stats">
              {skill.stats.map((s, i) => (
                <div key={s.label} className="sc-stat">
                  <div className="sc-stat-meta">
                    <span className="sc-stat-label">{s.label}</span>
                    <span className="sc-stat-val">{s.value}</span>
                  </div>
                  <div className="sc-stat-track">
                    <div
                      className="sc-stat-fill"
                      ref={el => { if (el) barRefs.current[i] = el; }}
                      style={{ '--bar-w': `${s.value}%` } as React.CSSProperties}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="sc-footer">
            <span className="sc-series">{skill.series}</span>
            <span className="sc-power">
              <span className="sc-power-label">PWR</span>
              {skill.power}
            </span>
          </div>

        </div>
      </div>
      </div>{/* /sc-floater */}
    </div>
  );
}

function Corner({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  return (
    <div className={`sc-corner sc-corner--${pos}`}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        {pos === 'tl' && <>
          <line x1="1" y1="1" x2="13" y2="1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="1" y1="1" x2="1" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <rect x="3" y="3" width="3" height="3" stroke="currentColor" strokeWidth="1"/>
        </>}
        {pos === 'tr' && <>
          <line x1="1" y1="1" x2="13" y2="1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="13" y1="1" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <rect x="8" y="3" width="3" height="3" stroke="currentColor" strokeWidth="1"/>
        </>}
        {pos === 'bl' && <>
          <line x1="1" y1="13" x2="1" y2="1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="1" y1="13" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <rect x="3" y="8" width="3" height="3" stroke="currentColor" strokeWidth="1"/>
        </>}
        {pos === 'br' && <>
          <line x1="13" y1="1" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="1" y1="13" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <rect x="8" y="8" width="3" height="3" stroke="currentColor" strokeWidth="1"/>
        </>}
      </svg>
    </div>
  );
}
