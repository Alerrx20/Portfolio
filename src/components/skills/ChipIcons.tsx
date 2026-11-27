import type { ReactNode } from 'react';
import type { ChipIcon } from './rarityConfig';
import { TechLogo } from './TechLogo';

/** Line icons (24×24, stroke = currentColor) for the bottom chips of a card. */
const PATHS: Record<Exclude<ChipIcon, 'logo'>, ReactNode> = {
  braces: <path d="M9 4C7 4 6 5 6 7v2c0 1.5-1 2.5-2.5 3C5 12.5 6 13.5 6 15v2c0 2 1 3 3 3M15 4c2 0 3 1 3 3v2c0 1.5 1 2.5 2.5 3-1.5.5-2.5 1.5-2.5 3v2c0 2-1 3-3 3" />,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  cube: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5" />,
  leaf: <path d="M5 19C5 11 10 5 20 5c0 10-6 15-14 15M5 19c3-5 6-8 10-10" />,
  power: <path d="M12 3v8M7 6.5a7 7 0 1 0 10 0" />,
  nodes: <><circle cx="12" cy="5" r="2.2" /><circle cx="5" cy="18" r="2.2" /><circle cx="19" cy="18" r="2.2" /><path d="M11 7l-5 9M13 7l5 9M7.2 18h9.6" /></>,
  mail: <path d="M3 6h18v12H3zM3 6l9 7 9-7" />,
  container: <path d="M3 11h18v8H3zM5 11V7h4v4M10 11V7h4v4M15 11V7h4v4" />,
  infinity: <path d="M12 12c-2-3-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1 6-4zm0 0c2 3 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1-6 4z" />,
  cloud: <path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z" />,
  shield: <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2 2 4-4" />,
  git: <><circle cx="6" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="8" r="2" /><path d="M6 8v8M18 10c0 4-4 5-10 7" /></>,
  sync: <path d="M20 8A8 8 0 0 0 6 6M4 3v4h4M4 16a8 8 0 0 0 14 2M20 21v-4h-4" />,
  layers: <path d="M12 3l9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5" />,
  grid: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
  chart: <path d="M3 20h18M5 16l4-5 4 3 6-8" />,
  pulse: <path d="M3 12h4l2-6 4 12 2-6h6" />,
  database: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></>,
  table: <path d="M3 5h18v14H3zM3 10h18M3 15h18M9 5v14M15 5v14" />,
};

export function ChipIconView({ icon, skillId }: { icon: ChipIcon; skillId: string }) {
  if (icon === 'logo') return <span className="sk-chip-logo"><TechLogo id={skillId} fallbackSize={22} /></span>;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[icon]}
    </svg>
  );
}
