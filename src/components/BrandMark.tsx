export function BrandMark({ size = 18, color = "url(#bm-grad)" }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <defs>
        <linearGradient id="bm-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffeaa4" />
          <stop offset="1" stopColor="#c69a47" />
        </linearGradient>
      </defs>
      <path d="M3 19 L9 5 L12 12 L15 5 L21 19" stroke={color} strokeWidth="1.6" strokeLinejoin="miter" />
      <path d="M8 19 L12 11 L16 19" stroke={color} strokeWidth="1.6" strokeLinejoin="miter" />
    </svg>
  );
}
