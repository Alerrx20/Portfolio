import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SkillCard } from './SkillCard';
import { SKILLS } from './rarityConfig';
import { gatherDeck, type Deck } from './dealCards';
import './SkillsSection.css';
import LegendDivider from '../LegendDivider/LegendDivider';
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
          <ArcaneEyeBrow text="Tech Stack" />

          <h2 className="skills-title">
            Tech stack{' '} by
            <span className="accent"> cards.</span>
          </h2>

          <p className="skills-subtitle">
            Tecnologías y herramientas que uso para crear experiencias digitales escalables.
          </p>

          <GoldenDivider />

          <div className="skills-legend">
            <div className="legend-item">
              {/* <div className="legend-dot legend-dot--legendary" /> */}
              <GemIcon color="gold" size={100} />
              <div className="legend-text">
                <span className="legend-label">Legendary</span>
                <span className="legend-desc">Core tech &amp; herramientas dominadas</span>
              </div>
            </div>
            <div className="legend-item">
              {/* <div className="legend-dot legend-dot--epic" /> */}
              <GemIcon color="purple" size={100} />
              <div className="legend-text">
                <span className="legend-label">Epic</span>
                <span className="legend-desc">Herramientas que potencian mi trabajo</span>
              </div>
            </div>
            <div className="legend-item">
              {/* <div className="legend-dot legend-dot--rare" /> */}
              <GemIcon color="blue" size={100} />
              <div className="legend-text">
                <span className="legend-label">Rare</span>
                <span className="legend-desc">Lenguajes y tecnologías esenciales</span>
              </div>
            </div>
          </div>

          <p className="skills-signature">
            «Al fin se trata de usar tecnologías, sino de combinarlas para crear valor.»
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
              aria-label="Mostrar las cartas de tecnologías"
            >
              <span className="skills-deck-hint">
                <span className="skills-deck-hint-icon" aria-hidden="true">✦</span>
                Mostrar tecnologías
              </span>
            </button>
          )}
        </div>

      </div>

      {/* CTA */}
      <div className="skills-cta">
        <button className="skills-cta-btn">
          Ver detalles de cada tecnología
          <span className="skills-cta-arrow">→</span>
        </button>
      </div>

    </section>
  );
}
