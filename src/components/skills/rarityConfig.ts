import type { Messages } from '../../i18n/locales/en';

export type Rarity = 'legendary' | 'epic' | 'rare';

/** Skill ids; each needs an entry in the locales (skills.items). */
export type SkillId = keyof Messages['skills']['items'];

/** Projects a skill was used in; names live in the locales (skills.projects). */
export type ProjectId = keyof Messages['skills']['projects'];

export interface StatEntry { label: string; value: number; }

export type ChipIcon =
  | 'logo' | 'braces' | 'code' | 'cube' | 'leaf' | 'power' | 'nodes' | 'mail'
  | 'container' | 'infinity' | 'cloud' | 'shield' | 'git' | 'sync' | 'layers'
  | 'grid' | 'chart' | 'pulse' | 'database' | 'table';

export interface SkillData {
  id: SkillId;
  /** Brand colour of the technology, used for the logo aura. */
  brand: string;
  /** Icons for the two left chips at the bottom of the card. */
  chips: [ChipIcon, ChipIcon];
  /** Real years of experience, e.g. '3+'. When missing the chip shows PWR. */
  yearsExp?: string;
  /** Where it was used, shown in the detail panel. */
  usedIn: ProjectId[];
  title: string;
  rarity: Rarity;
  power: number;
  series: string;
  stats: StatEntry[];
}

export const RARITY_CONFIG = {
  legendary: {
    label: 'LEGENDARY',
    symbol: '◆',
    crown: true,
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
    crown: false,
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
    crown: false,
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
    usedIn: ['iot', 'safety', 'web'],
    brand: '#f89820',
    chips: ['braces', 'logo'],
    title: 'Java',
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
    usedIn: ['iot', 'safety', 'web'],
    brand: '#6db33f',
    chips: ['leaf', 'power'],
    title: 'Spring Boot',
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
    usedIn: ['iot', 'web'],
    brand: '#dd0031',
    chips: ['logo', 'cube'],
    title: 'Angular',
    rarity: 'legendary',
    power: 88,
    series: 'FRONTEND · SPA',
    stats: [
      { label: 'Mastery', value: 78 },
      { label: 'RxJS', value: 72 },
      { label: 'Arch', value: 76 },
    ],
  },
  {
    id: 'typescript',
    usedIn: ['iot', 'personal'],
    brand: '#3178c6',
    chips: ['logo', 'code'],
    title: 'TypeScript',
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
    usedIn: ['iot', 'safety'],
    brand: '#ff6600',
    chips: ['nodes', 'mail'],
    title: 'Microservices · RabbitMQ',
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
    usedIn: ['web'],
    brand: '#2496ed',
    chips: ['container', 'infinity'],
    title: 'Docker · Jenkins',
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
    usedIn: ['iot'],
    brand: '#ff9900',
    chips: ['cloud', 'shield'],
    title: 'AWS Cloud',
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
    usedIn: ['iot'],
    brand: '#ef7b4d',
    chips: ['git', 'sync'],
    title: 'ArgoCD',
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
    id: 'keycloak',
    usedIn: ['iot'],
    brand: '#33c6e9',
    chips: ['shield', 'logo'],
    title: 'Keycloak',
    rarity: 'epic',
    power: 82,
    series: 'SECURITY · IAM',
    stats: [
      { label: 'SSO', value: 84 },
      { label: 'Tenants', value: 80 },
      { label: 'Access', value: 82 },
    ],
  },
  {
    id: 'debezium',
    usedIn: ['iot'],
    brand: '#48bfe0',
    chips: ['database', 'sync'],
    title: 'Debezium',
    rarity: 'epic',
    power: 80,
    series: 'DATA · STREAMING',
    stats: [
      { label: 'CDC', value: 82 },
      { label: 'Events', value: 80 },
      { label: 'Pipelines', value: 78 },
    ],
  },
  {
    id: 'mcp',
    usedIn: ['iot'],
    brand: '#d4a27f',
    chips: ['nodes', 'code'],
    title: 'AI Agents · MCP',
    rarity: 'epic',
    power: 84,
    series: 'AI · AUTOMATION',
    stats: [
      { label: 'Agents', value: 84 },
      { label: 'MCP', value: 86 },
      { label: 'Workflow', value: 82 },
    ],
  },
  {
    id: 'microfrontends',
    usedIn: ['iot'],
    brand: '#a855f7',
    chips: ['layers', 'grid'],
    title: 'Microfrontends',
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
    usedIn: ['iot'],
    brand: '#f46800',
    chips: ['chart', 'pulse'],
    title: 'Grafana',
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
    usedIn: ['web'],
    brand: '#4f9bd9',
    chips: ['database', 'table'],
    title: 'PostgreSQL',
    rarity: 'rare',
    power: 74,
    series: 'DATA · PERSISTENCE',
    stats: [
      { label: 'Queries', value: 76 },
      { label: 'Design', value: 72 },
      { label: 'Perf', value: 74 },
    ],
  },
  {
    id: 'sonarqube',
    usedIn: ['iot'],
    brand: '#549dd0',
    chips: ['pulse', 'shield'],
    title: 'SonarQube',
    rarity: 'rare',
    power: 75,
    series: 'QUALITY · CODE',
    stats: [
      { label: 'Quality', value: 78 },
      { label: 'Coverage', value: 72 },
      { label: 'Gates', value: 75 },
    ],
  },
];
