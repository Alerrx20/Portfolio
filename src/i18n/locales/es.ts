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
      'Desarrollador Full-Stack con más de 3 años construyendo aplicaciones web robustas. Diseño sistemas backend con Java y Spring Boot, desarrollo SPAs dinámicas en Angular y orquesto microservicios que escalan — con el código limpio como algo innegociable.',
    meta: {
      experience: 'Experiencia',
      experienceValue: '3+ años',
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
    detail: {
      open: 'Ver detalles de {{name}}',
      close: 'Cerrar',
      prev: 'Tecnología anterior',
      next: 'Tecnología siguiente',
      usedIn: 'Dónde la he usado',
      counter: '{{current}} de {{total}}',
    },
    projects: {
      iot: 'Plataforma IoT de activos',
      safety: 'Plataforma crítica de seguridad',
      web: 'Aplicaciones web empresariales',
      personal: 'Este portfolio',
    },
    items: {
      java: {
        category: 'Lenguaje',
        achievement: 'Lenguaje principal de todos los backends que he construido desde 2023, de APIs REST a microservicios orientados a eventos.',
      },
      'spring-boot': {
        category: 'Framework backend',
        achievement: 'Diseño y desarrollo de microservicios escalables y APIs RESTful para plataformas IoT.',
      },
      angular: {
        category: 'Framework frontend',
        achievement: 'Interfaces complejas y reactivas para gestionar y visualizar datos de activos IoT.',
      },
      typescript: {
        category: 'Lenguaje',
        achievement: 'Frontends tipados y mantenibles en Angular, y este mismo portfolio en React.',
      },
      microservices: {
        category: 'Arquitectura',
        achievement: 'Entrega en tiempo real de alertas críticas mediante colas RabbitMQ en una plataforma crítica.',
      },
      'docker-jenkins': {
        category: 'DevOps · CI/CD',
        achievement: 'Servicios en contenedores y pipelines de CI que compilan, prueban y despliegan cada cambio.',
      },
      aws: {
        category: 'Cloud Practitioner',
        achievement: 'AWS Certified Cloud Practitioner, desplegando cargas de trabajo en producción en AWS.',
      },
      argocd: {
        category: 'GitOps · CD',
        achievement: 'Entrega continua a AWS con GitOps: el repositorio es la única fuente de verdad.',
      },
      keycloak: {
        category: 'Identidad · IAM',
        achievement: 'Gestión centralizada de identidades y control de acceso seguro en una plataforma multi-tenant.',
      },
      debezium: {
        category: 'CDC · Streaming',
        achievement: 'Captura de cambios (CDC) que alimenta una arquitectura de datos Medallion y modelos de lectura CQRS.',
      },
      mcp: {
        category: 'IA · Automatización',
        achievement: 'Agentes de IA con Model Context Protocol para automatizar el trabajo con Jira y bases de datos.',
      },
      sonarqube: {
        category: 'Calidad de código',
        achievement: 'Quality gates en cada cambio para mantener el código limpio y seguro.',
      },
      microfrontends: {
        category: 'Arquitectura frontend',
        achievement: 'Arquitectura frontend dividida en microfrontends independientes en una plataforma IoT.',
      },
      grafana: {
        category: 'Observabilidad',
        achievement: 'Observabilidad en tiempo real con Grafana: Loki para logs y Tempo para trazas.',
      },
      postgresql: {
        category: 'Base de datos',
        achievement: 'Modelado de datos relacionales para aplicaciones web y microservicios en producción.',
      },
    },
  },
  experience: {
    eyebrow: 'Experiencia',
    titleStart: 'El camino',
    titleAccent: 'recorrido.',
    subtitle: 'De montar switches a diseñar plataformas orientadas a eventos.',
    items: {
      iot: {
        period: 'Feb 2025 · Jul 2026 – Actualidad',
        role: 'Desarrollador Full-Stack',
        place: 'Eviden · Plataforma IoT de activos',
        summary: 'Microservicios con CQRS y captura de cambios (CDC), seguridad multi-tenant con Keycloak, despliegue GitOps a AWS y agentes de IA con MCP.',
      },
      safety: {
        period: 'Sep 2023 – Jul 2026',
        role: 'Desarrollador Full-Stack',
        place: 'Eviden · Plataforma crítica de seguridad',
        summary: 'Plataforma IoT crítica: microservicios en Java, Spring Boot y Quarkus que entregan alertas críticas en tiempo real mediante RabbitMQ.',
      },
      atos: {
        period: 'Mar – May 2023',
        role: 'Desarrollador de software',
        place: 'Atos',
        summary: 'APIs RESTful con Spring Boot siguiendo MVC, consumidas por aplicaciones Angular de una sola página.',
      },
      intern: {
        period: 'Jun – Jul 2020',
        role: 'Becario de IT',
        place: 'Ayuntamiento de Adeje',
        summary: 'Redes inalámbricas, cableado, switches y una migración de dominio: mis primeros pasos en IT.',
      },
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
