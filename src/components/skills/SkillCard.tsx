import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { AstralBackground, CardShell, type ClearZone } from '../card';
import { TechLogo } from './TechLogo';
import { CardBack } from './CardBack';
import { CardFrame } from './CardFrame';
import { ChipIconView } from './ChipIcons';
import { RARITY_CONFIG, type SkillData } from './rarityConfig';
import './SkillCard.css';

// Keep stars away from the logo and the text panels (100×160 card units).
const CLEAR_ZONES: ClearZone[] = [
  { x: 50, y: 53, r: 20 },
  { x: 28, y: 107, r: 15 }, { x: 50, y: 107, r: 15 }, { x: 72, y: 107, r: 15 },
  { x: 25, y: 136, r: 11 }, { x: 50, y: 136, r: 11 }, { x: 75, y: 136, r: 11 },
];

interface Props {
  skill: SkillData;
  onOpen?: () => void;
}

export function SkillCard({ skill, onOpen }: Props) {
  const cfg = RARITY_CONFIG[skill.rarity];
  const { t } = useTranslation();
  const category = t(`skills.items.${skill.id}.category`);
  const rarityLabel = t(`skills.rarity.${skill.rarity}`);
  // Longest word drives the title size so single long words never overflow.
  const longestWord = Math.max(...skill.title.split(/\s+/).map(w => w.length));

  return (
    <CardShell
      className={`sk-card sk-card--${skill.rarity}`}
      style={{
        '--rc': cfg.color,
        '--rc-rgb': cfg.colorRgb,
        '--rc-glow': cfg.glow,
        '--brand': skill.brand,
        '--word-len': longestWord,
      } as CSSProperties}
      floatClassName="sk-float"
      tiltClassName="sk-tilt"
      physics={{ strength: { x: 12, y: 12 } }}
      outside={<div className="sk-ambient" />}
    >
      <article className="sk-face" aria-label={`${skill.title} — ${category}, ${rarityLabel}`}>
        {/* Background: brand aura + astral plane */}
        <div className="sk-bg" />
        <AstralBackground seed={skill.id} clearZones={CLEAR_ZONES} />
        <div className="sk-foil" />
        <div className="sk-edge" />
        <div className="sk-glare" />

        <CardFrame />

        {/* Rarity banner */}
        <div className="sk-banner">
          <span className="sk-banner-icon" aria-hidden="true">
            {cfg.crown ? <Crown /> : <Diamond />}
          </span>
          {rarityLabel}
        </div>

        {/* Art: logo with orbital rings */}
        <div className="sk-art">
          <div className="sk-aura" />
          <svg className="sk-orbits" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <ellipse cx="50" cy="50" rx="46" ry="16" transform="rotate(-18 50 50)" />
            <ellipse cx="50" cy="50" rx="44" ry="14" transform="rotate(22 50 50)" />
          </svg>
          <div className="sk-logo"><TechLogo id={skill.id} /></div>
        </div>

        {/* Title plate */}
        <div className="sk-plate">
          <h3 className="sk-title">{skill.title}</h3>
          <p className="sk-category">{category}</p>
        </div>

        {/* Bottom chips */}
        <div className="sk-chips">
          {skill.chips.map((icon, i) => (
            <div key={i} className="sk-chip">
              <ChipIconView icon={icon} skillId={skill.id} />
            </div>
          ))}
          <div className="sk-chip sk-chip--stat">
            {skill.yearsExp ? (
              <><strong>{skill.yearsExp}</strong><span>{t('skills.yearsExp')}</span></>
            ) : (
              <><strong>{skill.power}</strong><span>{t('skills.power')}</span></>
            )}
          </div>
        </div>

        {/* Whole-card hit area; hidden with the face while the card is face down */}
        {onOpen && (
          <button
            type="button"
            className="sk-open"
            onClick={onOpen}
            aria-label={t('skills.detail.open', { name: skill.title })}
          />
        )}
      </article>

      {/* Card back — visible while the card is face down in the deck */}
      <CardBack />
    </CardShell>
  );
}

function Crown() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" /></svg>
  );
}

function Diamond() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l8 9-8 9-8-9z" /></svg>
  );
}
