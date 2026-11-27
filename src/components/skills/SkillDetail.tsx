import { useEffect, useRef, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { TechLogo } from './TechLogo';
import { RARITY_CONFIG, type SkillData } from './rarityConfig';
import './SkillDetail.css';

interface Props {
  skills: SkillData[];
  /** Index of the open skill, or null when the panel is closed. */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/**
 * Detail panel for one skill: the achievement and where it was used.
 * A native <dialog> gives focus trapping, Escape and the backdrop for free.
 */
export function SkillDetail({ skills, index, onIndexChange, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useTranslation();
  const open = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const step = (delta: number) => {
    if (index === null) return;
    onIndexChange((index + delta + skills.length) % skills.length);
  };

  const skill = index !== null ? skills[index] : null;
  const cfg = skill ? RARITY_CONFIG[skill.rarity] : null;

  return (
    <dialog
      ref={ref}
      className="skd"
      aria-labelledby="skd-title"
      // Escape fires `cancel`; keep React as the source of truth.
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      // A click on the backdrop lands on the dialog element itself.
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      style={cfg ? ({
        '--rc': cfg.color,
        '--rc-rgb': cfg.colorRgb,
        '--brand': skill!.brand,
      } as CSSProperties) : undefined}
    >
      {skill && cfg && (
        // Keyed so the entrance animation replays when browsing.
        <div className="skd-panel" key={skill.id}>
          <button type="button" className="skd-close" onClick={onClose} aria-label={t('skills.detail.close')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>

          <div className="skd-art" aria-hidden="true">
            <div className="skd-aura" />
            <div className="skd-logo"><TechLogo id={skill.id} fallbackSize={96} /></div>
          </div>

          <div className="skd-body">
            <p className="skd-rarity">
              <span aria-hidden="true">{cfg.symbol}</span> {t(`skills.rarity.${skill.rarity}`)}
            </p>
            <h3 className="skd-title" id="skd-title">{skill.title}</h3>
            <p className="skd-category">{t(`skills.items.${skill.id}.category`)}</p>

            <p className="skd-achievement">{t(`skills.items.${skill.id}.achievement`)}</p>

            <p className="skd-label">{t('skills.detail.usedIn')}</p>
            <ul className="skd-projects">
              {skill.usedIn.map((project) => (
                <li key={project}>{t(`skills.projects.${project}`)}</li>
              ))}
            </ul>
          </div>

          <nav className="skd-nav">
            <button type="button" onClick={() => step(-1)} aria-label={t('skills.detail.prev')}>←</button>
            <span className="skd-counter">
              {t('skills.detail.counter', { current: index! + 1, total: skills.length })}
            </span>
            <button type="button" onClick={() => step(1)} aria-label={t('skills.detail.next')}>→</button>
          </nav>
        </div>
      )}
    </dialog>
  );
}
