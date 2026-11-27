import { useTranslation } from 'react-i18next';
import type { Messages } from '../../i18n/locales/en';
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

type ProjectId = keyof Messages['projects']['items'];
type TagKey = keyof Messages['projects']['tags'];
/** Technology names stay as-is; generic tags are translated. */
type StackItem = string | { tag: TagKey };

interface Project {
  id: ProjectId;
  num: string;
  stack: StackItem[];
  shape: TileProps['shape'];
}

const PROJECTS: Project[] = [
  { id: 'backend', num: '01', stack: ['Java 17', 'Spring Boot', 'REST APIs', 'PostgreSQL'], shape: 'cube' },
  { id: 'frontend', num: '02', stack: ['Angular', 'TypeScript', 'RxJS'], shape: 'torus' },
  { id: 'cloud', num: '03', stack: ['AWS', 'Docker', 'Jenkins', 'CI/CD'], shape: 'shard' },
  { id: 'microservices', num: '04', stack: ['RabbitMQ', { tag: 'distributed' }, { tag: 'eventDriven' }], shape: 'cube' },
];

export function ProjectsGrid() {
  const { t } = useTranslation();

  return (
    <>
      <div className="section-head">
        <div>
          <div className="h-num">{t('projects.eyebrow')}</div>
          <div className="h-title">{t('projects.title')}</div>
        </div>
        <div className="h-meta">{t('projects.hint')}</div>
      </div>

      <section className="grid-2x2">
        {PROJECTS.map(p => (
          <Tile
            key={p.id}
            num={p.num}
            shape={p.shape}
            name={t(`projects.items.${p.id}.name`)}
            stack={p.stack.map(s => (typeof s === 'string' ? s : t(`projects.tags.${s.tag}`)))}
          />
        ))}
      </section>
    </>
  );
}
