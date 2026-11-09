import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { AnimatedTitle } from './components/AnimatedTitle';
import { RoleCycler } from './components/RoleCycler';
import { SlabCard } from './components/SlabCard';
import { ProjectsGrid } from './components/ProjectsGrid';
import { SkillsSection } from './components/skills/SkillsSection';
import { Footer } from './components/Footer';
import './index.css';
import './App.css';
import GemIcon from './components/GemIcon';

export default function App() {
  const [active, setActive] = useState('HOME');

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
            <span>PORTFOLIO · 2026</span>
            <span className="cert">AWS CERTIFIED</span>
          </div>

          <AnimatedTitle />

          <RoleCycler />

          <p className="hero-sub">
            Full-Stack Developer with 3 years building robust web applications.
            I architect backend systems with Java &amp; Spring Boot, ship dynamic
            SPAs in Angular, and orchestrate microservices that scale —
            with clean code as a non-negotiable.
          </p>

          <div className="hero-meta">
            <div>
              <div className="m-label">Experience</div>
              <div className="m-value">03 yrs</div>
            </div>
            <div>
              <div className="m-label">Stacks</div>
              <div className="m-value">04</div>
            </div>
            <div>
              <div className="m-label">Cert. (Dec 2024)</div>
              <div className="m-value">AWS</div>
            </div>
          </div>

          <div className="cta-row">
            <span className="btn btn-primary">See Work ↘</span>
            <span className="btn btn-ghost">Download CV</span>
          </div>
        </div>

        <SlabCard />
      </main>

      <SkillsSection />

      <ProjectsGrid />

      <Footer />
    </div>
  );
}
