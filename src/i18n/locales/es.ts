import type { Messages } from './en';

/** Spanish copy. Typed against the English shape: keys must match exactly. */
export const es: Messages = {
  meta: {
    title: 'Alejandro Real — Desarrollador Full-Stack',
  },
  language: {
    label: 'Idioma',
    en: 'Inglés',
    es: 'Español',
  },
  nav: {
    home: 'INICIO',
    work: 'PROYECTOS',
    process: 'PROCESO',
    contact: 'CONTACTO',
  },
  topbar: {
    role: 'FULL-STACK · TNF',
    openToWork: 'DISPONIBLE',
    hireMe: 'CONTRÁTAME',
    openMenu: 'Abrir menú de navegación',
    menu: 'MENÚ',
    availableForProjects: 'DISPONIBLE PARA PROYECTOS',
  },
  hero: {
    eyebrow: 'PORTFOLIO · {{year}}',
    certified: 'CERTIFICADO AWS',
    titleLines: ['Creando experiencias', 'digitales escalables,', 'frame a frame.'],
    currently: 'AHORA MISMO //',
    summary:
      'Desarrollador Full-Stack con 4 años construyendo aplicaciones web robustas. Diseño sistemas backend con Java y Spring Boot, desarrollo SPAs dinámicas en Angular y orquesto microservicios que escalan — con el código limpio como algo innegociable.',
    meta: {
      experience: 'Experiencia',
      experienceValue: '04 años',
      stacks: 'Stacks',
      cert: 'Cert. (dic 2024)',
    },
    seeWork: 'Ver proyectos',
    downloadCv: 'Descargar CV',
    cardAlt: 'Visionary Architect — Edición Creador 1/1',
    slab: {
      edition: 'EDICIÓN CREADOR {{year}}',
      series: 'PORTFOLIO MAESTRO 1/1',
    },
  },
  skills: {
    eyebrow: 'Tech Stack',
    titleStart: 'Tech stack en',
    titleAccent: 'cartas.',
    subtitle: 'Tecnologías y herramientas que uso para crear experiencias digitales escalables.',
    rarity: {
      legendary: 'Legendaria',
      epic: 'Épica',
      rare: 'Rara',
    },
    rarityDesc: {
      legendary: 'Tecnologías clave y herramientas dominadas',
      epic: 'Herramientas que potencian mi trabajo',
      rare: 'Lenguajes y tecnologías esenciales',
    },
    rarityTitle: 'Rarezas',
    signature: 'No se trata solo de usar tecnologías, sino de combinarlas para crear valor.',
    showCards: 'Mostrar tecnologías',
    showCardsAria: 'Mostrar las cartas de tecnologías',
    cta: 'Ver detalles de cada tecnología',
    yearsExp: 'AÑOS',
    power: 'PWR',
    items: {
      java: { category: 'Lenguaje' },
      'spring-boot': { category: 'Framework backend' },
      angular: { category: 'Framework frontend' },
      typescript: { category: 'Lenguaje' },
      microservices: { category: 'Arquitectura' },
      'docker-jenkins': { category: 'DevOps · CI/CD' },
      aws: { category: 'Cloud Practitioner' },
      argocd: { category: 'GitOps · CD' },
      microfrontends: { category: 'Arquitectura frontend' },
      grafana: { category: 'Observabilidad' },
      postgresql: { category: 'Base de datos' },
    },
  },
  projects: {
    eyebrow: '/ 03 — TRABAJO DESTACADO',
    title: 'Proceso y proyectos',
    hint: 'Pasa el cursor para ampliar',
    items: {
      backend: { name: 'Sistemas backend' },
      frontend: { name: 'SPA frontend' },
      cloud: { name: 'Cloud y DevOps' },
      microservices: { name: 'Microservicios' },
    },
    tags: {
      distributed: 'Distribuido',
      eventDriven: 'Orientado a eventos',
    },
  },
};
