import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GemIcon from '../GemIcon';
import { ArcaneEyeBrow } from '../ArcaneEyeBrow';
import type { Messages } from '../../i18n/locales/en';
import './ExperienceSection.css';

gsap.registerPlugin(ScrollTrigger);

type ExperienceId = keyof Messages['experience']['items'];

// Newest first. The gem follows the skill rarities: the further along the
// path, the rarer the stone.
const MILESTONES: { id: ExperienceId; gem: 'gold' | 'purple' | 'blue'; tags: string[] }[] = [
  { id: 'iot', gem: 'gold', tags: ['Spring Boot', 'CQRS', 'Debezium', 'Keycloak', 'Argo CD', 'MCP'] },
  { id: 'safety', gem: 'gold', tags: ['Java', 'Quarkus', 'RabbitMQ', 'IoT'] },
  { id: 'atos', gem: 'purple', tags: ['Spring Boot', 'Angular', 'REST'] },
  { id: 'intern', gem: 'blue', tags: ['Wi-Fi', 'LAN', 'Switches'] },
];

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-header > *', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.exp-header', start: 'top 85%', once: true },
      });

      // The rail draws itself as you scroll through the path.
      gsap.from('.exp-rail-fill', {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.exp-list', start: 'top 70%', end: 'bottom 60%', scrub: true },
      });

      gsap.utils.toArray<HTMLElement>('.exp-item', section).forEach((item) => {
        gsap.from(item.querySelectorAll('.exp-node, .exp-card'), {
          x: (i) => (i === 0 ? 0 : 24),
          scale: (i) => (i === 0 ? 0.6 : 1),
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 80%', once: true },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="exp-section" ref={sectionRef} aria-labelledby="exp-title">
      <div className="exp-header">
        <ArcaneEyeBrow text={t('experience.eyebrow')} />
        <h2 className="exp-title" id="exp-title">
          {t('experience.titleStart')}
          <span className="accent"> {t('experience.titleAccent')}</span>
        </h2>
        <p className="exp-subtitle">{t('experience.subtitle')}</p>
      </div>

      <div className="exp-list">
        <span className="exp-rail" aria-hidden="true"><span className="exp-rail-fill" /></span>
        <ol className="exp-items">

        {MILESTONES.map(({ id, gem, tags }) => (
          <li key={id} className={`exp-item exp-item--${gem}`}>
            <span className="exp-node" aria-hidden="true">
              <GemIcon color={gem} size={84} />
            </span>

            <article className="exp-card">
              <p className="exp-period">{t(`experience.items.${id}.period`)}</p>
              <h3 className="exp-role">{t(`experience.items.${id}.role`)}</h3>
              <p className="exp-place">{t(`experience.items.${id}.place`)}</p>
              <p className="exp-summary">{t(`experience.items.${id}.summary`)}</p>
              <ul className="exp-tags">
                {tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </article>
          </li>
        ))}
        </ol>
      </div>
    </section>
  );
}
