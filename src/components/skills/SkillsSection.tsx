import { useRef, useEffect, useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SkillCard } from './SkillCard';
import { SkillDetail } from './SkillDetail';
import { SKILLS } from './rarityConfig';
import { gatherDeck, type Deck } from './dealCards';
import './SkillsSection.css';
import GemIcon from '../GemIcon';
import { ArcaneEyeBrow } from '../ArcaneEyeBrow';
import { GoldenDivider } from '../GoldenDivider/GoldenDivider';
import { Signature } from '../Signature/Signature';

const LEGEND = [
  { rarity: 'legendary', gem: 'gold' },
  { rarity: 'epic', gem: 'purple' },
  { rarity: 'rare', gem: 'blue' },
] as const;

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);
  const titleRef   = useRef<HTMLDivElement>(null);
  const ctxRef     = useRef<gsap.Context | null>(null);
  // The deck waiting for a click (null while hidden, shuffling or dealt).
  const [deck, setDeck] = useState<Deck | null>(null);
  // relayout() mutates deck.rect in place; this re-renders the button with it.
  const [, bumpLayout] = useReducer((n: number) => n + 1, 0);
  // Skill shown in the detail panel (null = closed).
  const [detail, setDetail] = useState<number | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const section = sectionRef.current;
    const grid    = gridRef.current;
    const title   = titleRef.current;
    if (!section || !grid || !title) return;

    const ctx = gsap.context((self) => {
    // Title reveal
    gsap.fromTo(
      title.querySelectorAll('.skills-eyebrow, .skills-title, .skills-subtitle, .skills-legend, .skills-quote'),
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

  // Zooming or resizing reflows the grid while the deck waits: re-stack it on
  // the new layout and re-render so the click target follows.
  useEffect(() => {
    if (!deck) return;
    const onResize = () => {
      deck.relayout();
      bumpLayout();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [deck]);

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
            <span className="skills-legend-title">{t('skills.rarityTitle')}</span>
            {LEGEND.map(({ rarity, gem }) => (
              <div key={rarity} className={`legend-item legend-item--${rarity}`}>
                <span className="legend-gem" aria-hidden="true">
                  <GemIcon color={gem} size={84} />
                </span>
                <div className="legend-text">
                  <span className="legend-label">{t(`skills.rarity.${rarity}`)}</span>
                  <span className="legend-desc">{t(`skills.rarityDesc.${rarity}`)}</span>
                </div>
              </div>
            ))}
          </div>

          <figure className="skills-quote">
            <span className="skills-quote-mark" aria-hidden="true">“</span>
            <blockquote className="skills-quote-text">{t('skills.signature')}</blockquote>
            <figcaption className="skills-quote-footer">
              <span className="skills-quote-rule" aria-hidden="true" />
              <Signature className="skills-quote-signature" />
            </figcaption>
          </figure>
        </div>

        {/* Right column — card grid */}
        <div className="skills-grid" ref={gridRef}>
          {SKILLS.map((skill, i) => (
            <SkillCard key={skill.id} skill={skill} onOpen={() => setDetail(i)} />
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
        <button type="button" className="skills-cta-btn" onClick={() => setDetail(0)}>
          {t('skills.cta')}
          <span className="skills-cta-arrow">→</span>
        </button>
      </div>

      <SkillDetail
        skills={SKILLS}
        index={detail}
        onIndexChange={setDetail}
        onClose={() => setDetail(null)}
      />

    </section>
  );
}
