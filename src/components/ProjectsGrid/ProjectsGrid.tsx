import './ProjectsGrid.css';

interface TileProps {
  num: string;
  name: string;
  stack: string[];
  shape?: 'cube' | 'torus' | 'shard';
}

function Tile({ num, name, stack, shape = 'cube' }: TileProps) {
  const rotation = `${(num.charCodeAt(1) * 30) % 360}deg`;
  return (
    <div className="tile">
      <div className="tile-bg" />
      <div
        className={`tile-shape ${shape}`}
        style={{ '--r': rotation } as React.CSSProperties}
      />
      <div className="tile-overlay" />
      <div className="tile-content">
        <div className="tile-top">
          <span className="num">{num} / 04</span>
          <span className="arr">↗</span>
        </div>
        <div className="tile-bottom">
          <div className="name">{name}</div>
          <div className="stack">
            {stack.map((s, i) => <span key={i}>{s}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

const PROJECTS: TileProps[] = [
  { num: '01', name: 'Backend Systems', stack: ['Java 17', 'Spring Boot', 'REST APIs', 'PostgreSQL'], shape: 'cube' },
  { num: '02', name: 'Frontend SPA', stack: ['Angular', 'TypeScript', 'RxJS'], shape: 'torus' },
  { num: '03', name: 'Cloud & DevOps', stack: ['AWS', 'Docker', 'Jenkins', 'CI/CD'], shape: 'shard' },
  { num: '04', name: 'Microservices', stack: ['RabbitMQ', 'Distributed', 'Event-driven'], shape: 'cube' },
];

export function ProjectsGrid() {
  return (
    <>
      <div className="section-head">
        <div>
          <div className="h-num">/ 03 — SELECTED WORK</div>
          <div className="h-title">Process &amp; Projects</div>
        </div>
        <div className="h-meta">Hover to expand</div>
      </div>

      <section className="grid-2x2">
        {PROJECTS.map(p => <Tile key={p.num} {...p} />)}
      </section>
    </>
  );
}
