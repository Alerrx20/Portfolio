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
      'Full-Stack Developer with 3+ years building robust web applications. I architect backend systems with Java & Spring Boot, ship dynamic SPAs in Angular, and orchestrate microservices that scale — with clean code as a non-negotiable.',
    meta: {
      experience: 'Experience',
      experienceValue: '3+ yrs',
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
    detail: {
      open: 'Show details for {{name}}',
      close: 'Close',
      prev: 'Previous technology',
      next: 'Next technology',
      usedIn: 'Where I used it',
      counter: '{{current}} of {{total}}',
    },
    projects: {
      iot: 'IoT asset platform',
      safety: 'Critical safety platform',
      web: 'Enterprise web apps',
      personal: 'This portfolio',
    },
    items: {
      java: {
        category: 'Language',
        achievement: 'Main language of every backend I have built since 2023, from REST APIs to event-driven microservices.',
      },
      'spring-boot': {
        category: 'Backend Framework',
        achievement: 'Designed and built scalable microservices and RESTful APIs for IoT platforms.',
      },
      angular: {
        category: 'Frontend Framework',
        achievement: 'Built complex, reactive interfaces to manage and visualize IoT asset data.',
      },
      typescript: {
        category: 'Language',
        achievement: 'Typed, maintainable front ends in Angular, and this very portfolio in React.',
      },
      microservices: {
        category: 'Architecture',
        achievement: 'Real-time delivery of critical alerts through RabbitMQ queues on a mission-critical platform.',
      },
      'docker-jenkins': {
        category: 'DevOps · CI/CD',
        achievement: 'Containerized services and CI pipelines that build, test and ship every change.',
      },
      aws: {
        category: 'Cloud Practitioner',
        achievement: 'AWS Certified Cloud Practitioner, deploying production workloads to AWS.',
      },
      argocd: {
        category: 'GitOps · CD',
        achievement: 'Continuous delivery to AWS with GitOps: the repository is the single source of truth.',
      },
      keycloak: {
        category: 'Identity · IAM',
        achievement: 'Centralized identity management and secure access control for a multi-tenant platform.',
      },
      debezium: {
        category: 'CDC · Streaming',
        achievement: 'Change Data Capture feeding a Medallion data architecture and CQRS read models.',
      },
      mcp: {
        category: 'AI · Automation',
        achievement: 'Built AI agents with the Model Context Protocol to automate work with Jira and databases.',
      },
      sonarqube: {
        category: 'Code Quality',
        achievement: 'Quality gates on every change to keep the codebase clean and secure.',
      },
      microfrontends: {
        category: 'Frontend Architecture',
        achievement: 'Frontend architecture split into independent microfrontends on an IoT platform.',
      },
      grafana: {
        category: 'Observability',
        achievement: 'Real-time observability with Grafana: Loki for logs and Tempo for traces.',
      },
      postgresql: {
        category: 'Database',
        achievement: 'Relational data modelling for production web applications and microservices.',
      },
    },
  },
  experience: {
    eyebrow: 'Experience',
    titleStart: 'The path',
    titleAccent: 'so far.',
    subtitle: 'From racking switches to designing event-driven platforms.',
    items: {
      iot: {
        period: 'Feb 2025 · Jul 2026 – Present',
        role: 'Full-Stack Developer',
        place: 'Eviden · IoT asset platform',
        summary: 'Microservices with CQRS and Change Data Capture, multi-tenant security with Keycloak, GitOps delivery to AWS and AI agents with MCP.',
      },
      safety: {
        period: 'Sep 2023 – Jul 2026',
        role: 'Full-Stack Developer',
        place: 'Eviden · Critical safety platform',
        summary: 'Mission-critical IoT platform: Java, Spring Boot and Quarkus microservices delivering critical alerts in real time through RabbitMQ.',
      },
      atos: {
        period: 'Mar – May 2023',
        role: 'Software Developer',
        place: 'Atos',
        summary: 'RESTful APIs with Spring Boot following MVC, consumed by Angular single-page applications.',
      },
      intern: {
        period: 'Jun – Jul 2020',
        role: 'IT Intern',
        place: 'Adeje Town Council',
        summary: 'Wireless networks, cabling, switches and a domain migration: my first steps in IT.',
      },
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
