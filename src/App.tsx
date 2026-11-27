import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PORTFOLIO_YEAR } from './i18n';
import { TopBar } from './components/TopBar';
import { AnimatedTitle } from './components/AnimatedTitle';
import { RoleCycler } from './components/RoleCycler';
import { SlabCard } from './components/SlabCard';
import { ProjectsGrid } from './components/ProjectsGrid';
import { SkillsSection } from './components/skills/SkillsSection';
import { ExperienceSection } from './components/Experience/ExperienceSection';
import { Footer } from './components/Footer';
import './index.css';
import './App.css';

export default function App() {
  const [active, setActive] = useState('HOME');
  const { t } = useTranslation();

  return (
    <div className="page">
      <TopBar active={active} onNav={setActive} />
      {/* <div style={{ display: 'flex', gap: '20px', background: '#111', padding: '20px' }}>
      <GemIcon color="gold" size={80} />
      <GemIcon color="purple" size={80} />
      <GemIcon color="blue" size={80} />
    </div> */}

      <main className="hero">
        <div className="hero-left">
          <div className="eyebrow">
            <span className="bar" />
            <span>{t('hero.eyebrow', { year: PORTFOLIO_YEAR })}</span>
            <span className="cert">{t('hero.certified')}</span>
          </div>

          <AnimatedTitle />

          <RoleCycler />

          <p className="hero-sub">{t('hero.summary')}</p>

          <div className="hero-meta">
            <div>
              <div className="m-label">{t('hero.meta.experience')}</div>
              <div className="m-value">{t('hero.meta.experienceValue')}</div>
            </div>
            <div>
              <div className="m-label">{t('hero.meta.stacks')}</div>
              <div className="m-value">04</div>
            </div>
            <div>
              <div className="m-label">{t('hero.meta.cert')}</div>
              <div className="m-value">AWS</div>
            </div>
          </div>

          <div className="cta-row">
            <span className="btn btn-primary">{t('hero.seeWork')} ↘</span>
            <span className="btn btn-ghost">{t('hero.downloadCv')}</span>
          </div>
        </div>

        <SlabCard />
      </main>

      <SkillsSection />

      <ExperienceSection />

      <ProjectsGrid />

      <Footer />
    </div>
  );
}
