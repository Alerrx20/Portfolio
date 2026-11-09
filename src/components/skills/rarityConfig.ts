export type Rarity = 'legendary' | 'epic' | 'rare';

export interface StatEntry { label: string; value: number; }

export interface SkillData {
  id: string;
  title: string;
  category: string;
  rarity: Rarity;
  power: number;
  series: string;
  stats: StatEntry[];
}

export const RARITY_CONFIG = {
  legendary: {
    label: 'LEGENDARY',
    symbol: '◆',
    color: '#f3d77a',
    colorRgb: '243, 200, 80',
    glow: 'rgba(243, 200, 80, 0.55)',
    glowStrong: 'rgba(255, 210, 80, 0.85)',
    aura: 'rgba(243, 200, 80, 0.18)',
    borderColors: ['#ffeaa4', '#f3d77a', '#c69a47', '#e8b84b', '#ffeaa4'],
    badgeBg: 'linear-gradient(135deg, #2a1f06 0%, #1a1206 100%)',
  },
  epic: {
    label: 'EPIC',
    symbol: '✦',
    color: '#c45cff',
    colorRgb: '196, 92, 255',
    glow: 'rgba(196, 92, 255, 0.45)',
    glowStrong: 'rgba(220, 130, 255, 0.75)',
    aura: 'rgba(196, 92, 255, 0.14)',
    borderColors: ['#e29fff', '#c45cff', '#6f4ab3', '#9a3fd4', '#e29fff'],
    badgeBg: 'linear-gradient(135deg, #1e0f2e 0%, #120a1a 100%)',
  },
  rare: {
    label: 'RARE',
    symbol: '◈',
    color: '#5cd4ff',
    colorRgb: '92, 212, 255',
    glow: 'rgba(92, 212, 255, 0.38)',
    glowStrong: 'rgba(130, 230, 255, 0.65)',
    aura: 'rgba(92, 212, 255, 0.12)',
    borderColors: ['#a0e8ff', '#5cd4ff', '#2a88cc', '#4ab8e8', '#a0e8ff'],
    badgeBg: 'linear-gradient(135deg, #0a1820 0%, #060e14 100%)',
  },
} as const;

export const SKILLS: SkillData[] = [
  {
    id: 'java',
    title: 'Java',
    category: 'Language',
    rarity: 'legendary',
    power: 95,
    series: 'BACKEND · CORE',
    stats: [
      { label: 'Mastery', value: 92 },
      { label: 'Projects', value: 87 },
      { label: 'Depth', value: 95 },
    ],
  },
  {
    id: 'spring-boot',
    title: 'Spring Boot',
    category: 'Backend Framework',
    rarity: 'legendary',
    power: 90,
    series: 'BACKEND · CORE',
    stats: [
      { label: 'Mastery', value: 89 },
      { label: 'REST API', value: 93 },
      { label: 'Depth', value: 88 },
    ],
  },
  {
    id: 'angular',
    title: 'Angular',
    category: 'Frontend Framework',
    rarity: 'rare',
    power: 78,
    series: 'FRONTEND · SPA',
    stats: [
      { label: 'Mastery', value: 78 },
      { label: 'RxJS', value: 72 },
      { label: 'Arch', value: 76 },
    ],
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    category: 'Language',
    rarity: 'rare',
    power: 80,
    series: 'FRONTEND · CORE',
    stats: [
      { label: 'Mastery', value: 82 },
      { label: 'Types', value: 78 },
      { label: 'Patterns', value: 80 },
    ],
  },
  {
    id: 'microservices',
    title: 'Microservices · RabbitMQ',
    category: 'Architecture',
    rarity: 'legendary',
    power: 93,
    series: 'DISTRIBUTED · SYSTEMS',
    stats: [
      { label: 'Design', value: 90 },
      { label: 'Events', value: 88 },
      { label: 'Scale', value: 93 },
    ],
  },
  {
    id: 'docker-jenkins',
    title: 'Docker · Jenkins',
    category: 'DevOps · CI/CD',
    rarity: 'rare',
    power: 74,
    series: 'DEVOPS · AUTOMATION',
    stats: [
      { label: 'Containers', value: 78 },
      { label: 'Pipelines', value: 70 },
      { label: 'Automation', value: 74 },
    ],
  },
  {
    id: 'aws',
    title: 'AWS Cloud',
    category: 'Cloud Practitioner',
    rarity: 'legendary',
    power: 98,
    series: 'CLOUD · CERTIFIED',
    stats: [
      { label: 'Services', value: 85 },
      { label: 'Arch', value: 88 },
      { label: 'Certified', value: 100 },
    ],
  },
  {
    id: 'argocd',
    title: 'ArgoCD',
    category: 'GitOps · CD',
    rarity: 'epic',
    power: 80,
    series: 'DEVOPS · GITOPS',
    stats: [
      { label: 'GitOps', value: 80 },
      { label: 'Sync', value: 82 },
      { label: 'Deploy', value: 78 },
    ],
  },
  {
    id: 'microfrontends',
    title: 'Microfrontends',
    category: 'Frontend Arch',
    rarity: 'epic',
    power: 83,
    series: 'FRONTEND · ARCH',
    stats: [
      { label: 'Design', value: 85 },
      { label: 'Federation', value: 80 },
      { label: 'Scale', value: 83 },
    ],
  },
  {
    id: 'grafana',
    title: 'Grafana',
    category: 'Observability',
    rarity: 'epic',
    power: 76,
    series: 'OPS · MONITORING',
    stats: [
      { label: 'Dashboards', value: 78 },
      { label: 'Metrics', value: 75 },
      { label: 'Alerts', value: 74 },
    ],
  },
  {
    id: 'postgresql',
    title: 'PostgreSQL',
    category: 'Database',
    rarity: 'rare',
    power: 74,
    series: 'DATA · PERSISTENCE',
    stats: [
      { label: 'Queries', value: 76 },
      { label: 'Design', value: 72 },
      { label: 'Perf', value: 74 },
    ],
  },
];
