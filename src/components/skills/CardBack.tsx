import { useId } from 'react';
import { BrandMark } from '../BrandMark';
import './CardBack.css';

/** Mirrored corner ornament: double triangle + filigree. */
function Corner() {
  return (
    <g>
      <path d="M12 12H44L12 44Z" strokeWidth="1.1" />
      <path d="M16 16H32L16 32Z" strokeWidth="0.7" />
      <circle cx="21" cy="21" r="1.3" fill="currentColor" stroke="none" />
      <path
        d="M50 22c4-6 12-4 11 2c-1 5-8 4-7 0M60 24c5 2 9 0 12-4M22 50c-6 4-4 12 2 11c5-1 4-8 0-7M24 60c2 5 0 9-4 12"
        strokeWidth="0.7"
        opacity="0.8"
      />
    </g>
  );
}

const DIAMONDS =
  'M100 82l5 6-5 6-5-6zM100 226l5 6-5 6-5-6zM22 160l6-5 6 5-6 5zM166 160l6-5 6 5-6 5zM100 18l4 5-4 5-4-5zM100 292l4 5-4 5-4-5z';

/**
 * Ornate "arcane iridescent" card back (200×320 box, same ratio as the face).
 * Gold comes from currentColor; the iridescent rings drift while the deck waits.
 */
export function CardBack() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const blur = `${uid}-blur`;

  return (
    <div className="card-back" aria-hidden="true">
      <svg className="card-back-art" viewBox="0 0 200 320" fill="none" stroke="currentColor">
        <defs>
          <filter id={blur} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        {/* Nebula */}
        <rect x="1" y="1" width="198" height="318" rx="11" fill="#0a0912" stroke="none" />
        <g filter={`url(#${blur})`} stroke="none" className="card-back-nebula">
          <ellipse cx="60" cy="80" rx="70" ry="60" fill="#534ab7" fillOpacity="0.45" />
          <ellipse cx="150" cy="250" rx="60" ry="60" fill="#185fa5" fillOpacity="0.4" />
          <ellipse cx="100" cy="160" rx="34" ry="34" fill="#1d9e75" fillOpacity="0.18" />
        </g>

        {/* Frame */}
        <rect x="3" y="3" width="194" height="314" rx="10" strokeWidth="1.6" />
        <rect x="9" y="9" width="182" height="302" rx="5" strokeWidth="0.8" opacity="0.75" />

        {/* Axes, diagonals and chevrons */}
        <path
          d="M28 28L172 292M172 28L28 292M100 9V311M9 160H191M30 70L100 30L170 70M30 250L100 290L170 250M50 110L100 80L150 110M50 210L100 240L150 210"
          strokeWidth="0.6"
          opacity="0.45"
        />

        {/* Rings */}
        <circle cx="100" cy="160" r="80" fill="#0a0912" fillOpacity="0.6" stroke="none" />
        <circle cx="100" cy="160" r="80" strokeWidth="0.7" opacity="0.6" />
        <circle cx="100" cy="160" r="72" strokeWidth="1.5" />
        <circle className="card-back-iris card-back-iris--blue" cx="100" cy="160" r="72" stroke="#85b7eb" strokeWidth="0.6" />
        <circle className="card-back-iris card-back-iris--pink" cx="100" cy="160" r="72" stroke="#ed93b1" strokeWidth="0.6" />
        <circle className="card-back-spin" cx="100" cy="160" r="66" strokeWidth="0.6" opacity="0.7" strokeDasharray="2 3" />
        <circle cx="100" cy="160" r="52" strokeWidth="0.8" opacity="0.7" />

        {/* Side chevrons */}
        <path d="M12 132L40 160L12 188M188 132L160 160L188 188" strokeWidth="1.1" />
        <path d="M12 144L28 160L12 176M188 144L172 160L188 176" strokeWidth="0.7" opacity="0.7" />

        <path d={DIAMONDS} fill="currentColor" stroke="none" />

        {/* Corners */}
        <Corner />
        <g transform="translate(200 0) scale(-1 1)"><Corner /></g>
        <g transform="translate(0 320) scale(1 -1)"><Corner /></g>
        <g transform="translate(200 320) scale(-1 -1)"><Corner /></g>

        {/* Plate behind the logo: rounded rhombus, like the header badge */}
        <rect x="70" y="130" width="60" height="60" rx="12" fill="#120d06" strokeWidth="1.8" transform="rotate(45 100 160)" />
        <rect x="76" y="136" width="48" height="48" rx="8" strokeWidth="0.6" opacity="0.6" transform="rotate(45 100 160)" />
      </svg>

      <div className="card-back-mark">
        <BrandMark size={24} color="currentColor" />
      </div>

      {/* Light sweep across the gold */}
      <div className="card-back-sheen" />
    </div>
  );
}
