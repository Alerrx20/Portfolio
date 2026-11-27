/**
 * Ornate card frame drawn in a 200×320 box. Stroked with currentColor,
 * so one frame serves every rarity (gold, purple, blue).
 */

function Corner() {
  return (
    <g>
      {/* Inner bracket */}
      <path d="M14 46V20l6-6h26" strokeWidth="1.2" />
      {/* Diamond rune */}
      <path d="M25 19l4 4-4 4-4-4z" strokeWidth="1" />
      <circle cx="25" cy="23" r="0.9" fill="currentColor" stroke="none" />
      {/* Filigree curls */}
      <path d="M14 52c4 0 6 3 6 6M52 14c0 4 3 6 6 6" strokeWidth="0.9" opacity="0.8" />
      <path d="M33 14l3-3 3 3M14 33l-3 3 3 3" strokeWidth="0.9" />
    </g>
  );
}

function SideNotch() {
  return (
    <g>
      <path d="M3 180l7 7v22l-7 7" strokeWidth="1.2" />
      <path d="M10 194l4 4-4 4" strokeWidth="1" />
    </g>
  );
}

export function CardFrame() {
  return (
    <svg className="sk-frame" viewBox="0 0 200 320" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Outer border */}
      <rect x="3" y="3" width="194" height="314" rx="12" strokeWidth="1.8" />
      {/* Inner chamfered border */}
      <path d="M21 9h158l12 12v278l-12 12H21L9 299V21z" strokeWidth="0.9" opacity="0.55" />

      <Corner />
      <g transform="translate(200 0) scale(-1 1)"><Corner /></g>
      <g transform="translate(0 320) scale(1 -1)"><Corner /></g>
      <g transform="translate(200 320) scale(-1 -1)"><Corner /></g>

      <SideNotch />
      <g transform="translate(200 0) scale(-1 1)"><SideNotch /></g>

      {/* Bottom gem */}
      <path d="M100 306l9 9-9 9-9-9z" fill="#07050b" strokeWidth="1.4" />
      <path d="M100 311l4 4-4 4-4-4z" fill="currentColor" stroke="none" />
    </svg>
  );
}
