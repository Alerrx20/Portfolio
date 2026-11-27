import { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SkillCard } from './SkillCard';
import { SKILLS } from './rarityConfig';
import { gatherDeck, type Deck } from './dealCards';
import './SkillsSection.css';
import GemIcon from '../GemIcon';
import { ArcaneEyeBrow } from '../ArcaneEyeBrow';
import { GoldenDivider } from '../GoldenDivider/GoldenDivider';

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);
  const titleRef   = useRef<HTMLDivElement>(null);
  const ctxRef     = useRef<gsap.Context | null>(null);
  // The deck waiting for a click (null while hidden, shuffling or dealt).
  const [deck, setDeck] = useState<Deck | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const section = sectionRef.current;
    const grid    = gridRef.current;
    const title   = titleRef.current;
    if (!section || !grid || !title) return;

    const ctx = gsap.context((self) => {
    // Title reveal
    gsap.fromTo(
      title.querySelectorAll('.skills-eyebrow, .skills-title, .skills-subtitle, .skills-legend, .skills-signature'),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
          once: true,
        },
      }
    );

    // Card grid: dealt from a deck. Stat bars fill once every card is down.
    const cards = gsap.utils.toArray<HTMLElement>('.sk-card', grid);
    const showStats = () => section.classList.add('is-visible');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(cards, { opacity: 1 });
      showStats();
      return;
    }

    ScrollTrigger.create({
      trigger: grid,
      start: 'top 65%',
      once: true,
      // Timelines created in callbacks must be added to the context to be reverted.
      onEnter: () => self.add(() => gatherDeck(grid, cards, setDeck)),
    });
    }, section);
    ctxRef.current = ctx;

    return () => {
      ctx.revert();
      setDeck(null);
    };
  }, []);

  const shuffle = () => {
    const ctx = ctxRef.current;
    const section = sectionRef.current;
    if (!deck || !ctx || !section) return;
    setDeck(null);
    // Added to the context so it is reverted on unmount like everything else.
    ctx.add(() => deck.shuffleAndDeal(() => section.classList.add('is-visible')));
  };

  return (
    <section className="skills-section" ref={sectionRef}>

      <div className="skills-body">

        {/* Left column — text + legend */}
        <div className="skills-header" ref={titleRef}>
          {/* <div className="skills-eyebrow">
            <span className="skills-eyebrow-bar" />
            <span>Tech Stack</span>
          </div> */}
          <ArcaneEyeBrow text={t('skills.eyebrow')} />

          <h2 className="skills-title">
            {t('skills.titleStart')}
            <span className="accent"> {t('skills.titleAccent')}</span>
          </h2>

          <p className="skills-subtitle">
            {t('skills.subtitle')}
          </p>

          <GoldenDivider />

          <div className="skills-legend">
            <div className="legend-item">
              {/* <div className="legend-dot legend-dot--legendary" /> */}
              <GemIcon color="gold" size={100} />
              <div className="legend-text">
                <span className="legend-label">{t('skills.rarity.legendary')}</span>
                <span className="legend-desc">{t('skills.rarityDesc.legendary')}</span>
              </div>
            </div>
            <div className="legend-item">
              {/* <div className="legend-dot legend-dot--epic" /> */}
              <GemIcon color="purple" size={100} />
              <div className="legend-text">
                <span className="legend-label">{t('skills.rarity.epic')}</span>
                <span className="legend-desc">{t('skills.rarityDesc.epic')}</span>
              </div>
            </div>
            <div className="legend-item">
              {/* <div className="legend-dot legend-dot--rare" /> */}
              <GemIcon color="blue" size={100} />
              <div className="legend-text">
                <span className="legend-label">{t('skills.rarity.rare')}</span>
                <span className="legend-desc">{t('skills.rarityDesc.rare')}</span>
              </div>
            </div>
          </div>

          <p className="skills-signature">
            {t('skills.signature')}
          </p>
        </div>

        {/* Right column — card grid */}
        <div className="skills-grid" ref={gridRef}>
          {SKILLS.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}

          {deck && (
            <button
              type="button"
              className="skills-deck-btn"
              style={{
                left: deck.rect.left,
                top: deck.rect.top,
                width: deck.rect.width,
                height: deck.rect.height,
              }}
              onClick={shuffle}
              aria-label={t('skills.showCardsAria')}
            >
              <span className="skills-deck-hint">
                <span className="skills-deck-hint-icon" aria-hidden="true">✦</span>
                {t('skills.showCards')}
              </span>
            </button>
          )}
        </div>

      </div>

      {/* CTA */}
      <div className="skills-cta">
        <button className="skills-cta-btn">
          {t('skills.cta')}
          <span className="skills-cta-arrow">→</span>
        </button>
      </div>

    </section>
  );
}
