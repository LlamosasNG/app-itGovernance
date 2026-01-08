import type { ProjectDocument, ProjectInfo } from '../types'

export const projectInfo: ProjectInfo[] = [
  {
    id: 'intro',
    title: 'Introducción',
    icon: 'DocumentTextIcon',
    content: `Este proyecto final integra los conocimientos adquiridos durante el curso de IT Governance, aplicando frameworks reconocidos internacionalmente como COBIT, ITIL e ISO 27000 para el diseño e implementación de un sistema de gobernanza de TI y alineado con los objetivos estratégicos de la organización Tanium.
    
    Tanium es una empresa de software estadounidense real, muy conocida en el ámbito de la ciberseguridad y gestión de endpoints. Vamos a definir su marco estratégico basándonos en su operación conocida. El proyecto abarca desde la definición estratégica hasta la implementación operativa, incluyendo análisis de riesgos, planes de continuidad y gestión de servicios de TI.`,
  },
  {
    id: 'objetivo',
    title: 'Objetivo',
    icon: 'FlagIcon',
    content: `Diseñar e implementar un marco de gobernanza de TI que permita alinear los servicios tecnológicos con los objetivos estratégicos de la organización, asegurando la entrega de valor, la gestión efectiva de riesgos y el uso óptimo de los recursos tecnológicos.`,
  },
  {
    id: 'descripcion',
    title: 'Descripción del Servicio',
    icon: 'ServerIcon',
    content: `El servicio de IT propuesto contempla la implementación de un sistema integral de gestión de tecnologías de la información que incluye:

    • Gestión de servicios basada en ITIL
    • Gobierno de TI con COBIT
    • Gestión de seguridad de la información con ISO 27000
    • Análisis de impacto al negocio (BIA)
    • Planes de continuidad y recuperación ante desastres`,
  },
  {
    id: 'mision',
    title: 'Misión',
    icon: 'RocketLaunchIcon',
    content: `Protegemos a las organizaciones preocupadas por la seguridad como la plataforma en tiempo real para IA que ofrece soluciones autónomas, potencia el ecosistema de IA y permite a las organizaciones mitigar el riesgo y mantener los niveles más altos de confianza operativa.`,
  },
  {
    id: 'vision',
    title: 'Visión',
    icon: 'EyeIcon',
    content: `Brindar certeza en tiempos de incertidumbre. Creemos que las organizaciones deben poder ver, controlar y remediar cada punto final en tiempo real, a escala y con automatización inteligente.`,
  },
  {
    id: 'valores',
    title: 'Valores',
    icon: 'HeartIcon',
    content: `• Transparencia Radical: Crear una visibilidad completa, sin puntos ciegos.
    • Velocidad y Eficiencia: Ofrecer respuestas y soluciones en segundos, no en horas.
    • Seguridad por Diseño: Integrar la ciberseguridad en el núcleo de la gestión de sistemas.
    • Confianza del Cliente: Ser el pilar fundamental en la postura de seguridad de nuestros clientes.`,
  },
]

export const projectDocuments: ProjectDocument[] = [
  // Documentación Estratégica
  {
    id: 'metas-corporativas',
    title: 'Metas Corporativas (COBIT)',
    description:
      'Metas corporativas alineadas con las cuatro dimensiones del Balanced Scorecard: Financiera, Cliente, Procesos Internos y Aprendizaje',
    category: 'strategic',
    documentUrl: '/documents/project/metas-corporativas.png',
    tags: ['COBIT', 'Balanced Scorecard', 'Estrategia'],
    status: 'available',
  },
  // {
  //   id: 'metas-it',
  //   title: 'Metas IT (COBIT)',
  //   description:
  //     'Metas de TI derivadas de las metas corporativas, organizadas por dimensión del Balanced Scorecard',
  //   category: 'strategic',
  //   documentUrl: '/documents/project/metas-it.pdf',
  //   tags: ['COBIT', 'IT Goals', 'Balanced Scorecard'],
  //   status: 'available',
  // },
  {
    id: 'cascada-metas',
    title: 'Cascada de Metas',
    description:
      'Mapeo de relaciones primarias y secundarias entre metas corporativas y metas de IT según COBIT',
    category: 'strategic',
    documentUrl: '/documents/project/cascada-metas.png',
    tags: ['COBIT', 'Mapeo', 'Alineamiento'],
    status: 'available',
  },
  {
    id: 'mapa-estrategico',
    title: 'Mapa Estratégico (Balanced Scorecard)',
    description:
      'Mapa estratégico desarrollado con COBIT, integrando una meta corporativa y una meta de IT',
    category: 'strategic',
    documentUrl: '/documents/project/mapa-estrategico.png',
    tags: ['COBIT', 'BSC', 'Estrategia'],
    status: 'available',
  },

  // Documentación Técnica
  {
    id: 'caso-negocio',
    title: 'Caso de Negocio',
    description:
      'Documento formal que justifica la inversión en el proyecto de gobernanza de TI',
    category: 'technical',
    documentUrl: '/documents/tasks/caso-negocio.pdf',
    tags: ['Business Case', 'ROI', 'Justificación'],
    status: 'available',
  },
  {
    id: 'cedula-servicio',
    title: 'Cédula de Servicio (ITIL)',
    description:
      'Cédula de servicio completa desarrollada según las mejores prácticas de ITIL',
    category: 'technical',
    documentUrl: '/documents/tasks/cedula-servicio.pdf',
    tags: ['ITIL', 'Service Design', 'Catálogo'],
    status: 'available',
  },
  {
    id: 'inventario-activos',
    title: 'Inventario de Activos',
    description:
      'Inventario consolidado de activos de información de los tres procesos principales',
    category: 'technical',
    documentUrl: '/documents/project/inventario-activos.pdf',
    tags: ['Activos', 'Inventario', 'CMDB'],
    status: 'available',
  },
  {
    id: 'matriz-riesgos',
    title: 'Matriz de Riesgos (ISO 27000)',
    description:
      'Matriz de riesgos elaborada con ISO 27000, incluyendo matriz CID y análisis de infraestructuras críticas',
    category: 'analysis',
    documentUrl: '/documents/project/matriz-riesgos.pdf',
    tags: ['ISO 27000', 'Riesgos', 'Seguridad'],
    status: 'available',
  },

  // BIA y Continuidad
  {
    id: 'bia-tactico-1',
    title: 'BIA Táctico',
    description:
      'Análisis de Impacto al Negocio a nivel táctico del primer proceso crítico',
    category: 'analysis',
    documentUrl: '/documents/project/bia-tactico.pdf',
    tags: ['BIA', 'Continuidad', 'Análisis'],
    status: 'available',
  },
  /**
  {
    id: 'bia-tactico-2',
    title: 'BIA Táctico - Proceso 2',
    description:
      'Análisis de Impacto al Negocio a nivel táctico del segundo proceso crítico',
    category: 'analysis',
    documentUrl: '/documents/project/bia-tactico-2.pdf',
    tags: ['BIA', 'Continuidad', 'Análisis'],
    status: 'available',
  },
  {
    id: 'bia-tactico-3',
    title: 'BIA Táctico - Proceso 3',
    description:
      'Análisis de Impacto al Negocio a nivel táctico del tercer proceso crítico',
    category: 'analysis',
    documentUrl: '/documents/project/bia-tactico-3.pdf',
    tags: ['BIA', 'Continuidad', 'Análisis'],
    status: 'available',
  },
  */
  {
    id: 'bia-operacional',
    title: 'BIA Operacional',
    description:
      'Análisis de Impacto al Negocio a nivel operacional consolidado',
    category: 'analysis',
    documentUrl: '/documents/project/bia-operacional.pdf',
    tags: ['BIA', 'Operaciones', 'Análisis'],
    status: 'available',
  },
  {
    id: 'plan-continuidad',
    title: 'Plan de Continuidad',
    description:
      'Plan integral de continuidad del negocio y recuperación ante desastres',
    category: 'analysis',
    documentUrl: '/documents/project/plan-continuidad.pdf',
    tags: ['BCP', 'DRP', 'Continuidad'],
    status: 'available',
  },
]
