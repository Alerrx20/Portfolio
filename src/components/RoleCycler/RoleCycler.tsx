import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useTranslation } from 'react-i18next';
import './RoleCycler.css';

const ROLES = [
  'Java · Spring Boot',
  'Angular · TypeScript',
  'Microservices · RabbitMQ',
  'Docker · Jenkins · CI/CD',
  'AWS Cloud Practitioner',
];

export function RoleCycler() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const items = trackRef.current?.querySelectorAll<HTMLElement>('.role-item');
    if (!items || items.length === 0) return;

    // Set all items to their starting state: hidden below
    gsap.set(items, { yPercent: 100, opacity: 0 });

    const VISIBLE = 1.8;   // seconds each role stays readable
    const TRANSITION = 0.5; // seconds to slide in/out
    const CYCLE = VISIBLE + TRANSITION;

    const tl = gsap.timeline({ repeat: -1 });

    items.forEach((item, i) => {
      const offset = i * CYCLE;

      tl.to(item, {
        yPercent: 0,
        opacity: 1,
        duration: TRANSITION,
        ease: 'power2.out',
      }, offset)
        .to(item, {
          yPercent: -100,
          opacity: 0,
          duration: TRANSITION,
          ease: 'power2.in',
        }, offset + VISIBLE);
    });

    return () => { tl.kill(); };
  }, []);

  return (
    <div className="role-cycle">
      <span className="label">{t('hero.currently')}</span>
      <div className="role-track-wrap">
        <div className="role-track" ref={trackRef}>
          {ROLES.map((r, i) => (
            <div className="role-item" key={i}>
              <i className="marker" />
              {r}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
