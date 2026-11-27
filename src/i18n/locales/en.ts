/**
 * English copy — the source of truth. Every other locale is typed against
 * this shape, so a missing or extra key fails the TypeScript build.
 * Technology names, my name and contact details are not translated.
 */
export const en = {
  meta: {
    title: 'Alejandro Real — Full-Stack Developer',
  },
  language: {
    label: 'Language',
    en: 'English',
    es: 'Spanish',
  },
  nav: {
    home: 'HOME',
    work: 'WORK',
    process: 'PROCESS',
    contact: 'CONTACT',
  },
  topbar: {
    role: 'FULL-STACK · TNF',
    openToWork: 'OPEN TO WORK',
    hireMe: 'HIRE ME',
    openMenu: 'Open navigation menu',
    menu: 'MENU',
    availableForProjects: 'AVAILABLE FOR PROJECTS',
  },
  hero: {
    eyebrow: 'PORTFOLIO · {{year}}',
    certified: 'AWS CERTIFIED',
    // Three lines; the middle one gets the iridescent gradient.
    titleLines: ['Crafting scalable', 'digital experiences,', 'frame by frame.'],
    currently: 'CURRENTLY //',
    summary:
      'Full-Stack Developer with 4 years building robust web applications. I architect backend systems with Java & Spring Boot, ship dynamic SPAs in Angular, and orchestrate microservices that scale — with clean code as a non-negotiable.',
    meta: {
      experience: 'Experience',
      experienceValue: '04 yrs',
      stacks: 'Stacks',
      cert: 'Cert. (Dec 2024)',
    },
    seeWork: 'See Work',
    downloadCv: 'Download CV',
    cardAlt: 'Visionary Architect — Creator Edition 1/1',
    slab: {
      edition: '{{year}} CREATOR EDITION',
      series: 'PORTFOLIO MASTER 1/1',
    },
  },
  skills: {
    eyebrow: 'Tech Stack',
    titleStart: 'Tech stack by',
    titleAccent: 'cards.',
    subtitle: 'Technologies and tools I use to build scalable digital experiences.',
    rarity: {
      legendary: 'Legendary',
      epic: 'Epic',
      rare: 'Rare',
    },
    rarityDesc: {
      legendary: 'Core tech & mastered tools',
      epic: 'Tools that power up my work',
      rare: 'Essential languages & technologies',
    },
    rarityTitle: 'Rarities',
    signature: 'It’s not just about using technologies, but combining them to create value.',
    showCards: 'Show technologies',
    showCardsAria: 'Show the technology cards',
    cta: 'See details for each technology',
    yearsExp: 'YRS EXP',
    power: 'PWR',
    items: {
      java: { category: 'Language' },
      'spring-boot': { category: 'Backend Framework' },
      angular: { category: 'Frontend Framework' },
      typescript: { category: 'Language' },
      microservices: { category: 'Architecture' },
      'docker-jenkins': { category: 'DevOps · CI/CD' },
      aws: { category: 'Cloud Practitioner' },
      argocd: { category: 'GitOps · CD' },
      microfrontends: { category: 'Frontend Architecture' },
      grafana: { category: 'Observability' },
      postgresql: { category: 'Database' },
    },
  },
  projects: {
    eyebrow: '/ 03 — SELECTED WORK',
    title: 'Process & Projects',
    hint: 'Hover to expand',
    items: {
      backend: { name: 'Backend Systems' },
      frontend: { name: 'Frontend SPA' },
      cloud: { name: 'Cloud & DevOps' },
      microservices: { name: 'Microservices' },
    },
    tags: {
      distributed: 'Distributed',
      eventDriven: 'Event-driven',
    },
  },
};

export type Messages = typeof en;
