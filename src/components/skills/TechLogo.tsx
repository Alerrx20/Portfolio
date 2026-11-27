import { getTechLogo } from './TechLogos';
import { TECH_LOGO_ASSETS } from './techLogoAssets';

interface Props {
  id: string;
  /** Size for the hand-drawn fallback icon. Images fill their container. */
  fallbackSize?: number;
}

/** Official logo image(s) for a skill, or the hand-drawn icon as fallback. */
export function TechLogo({ id, fallbackSize = 80 }: Props) {
  const sources = TECH_LOGO_ASSETS[id];
  if (!sources) return getTechLogo(id, fallbackSize);

  return (
    <span className={`tech-logo tech-logo--${sources.length}`}>
      {sources.map((src) => (
        <img key={src} src={src} alt="" draggable={false} decoding="async" />
      ))}
    </span>
  );
}
