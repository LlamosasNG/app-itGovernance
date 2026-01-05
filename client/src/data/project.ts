import type { ProjectDocument, ProjectInfo } from '../types'

export const projectInfo: ProjectInfo[] = [
  {
    id: 'intro',
    title: 'Introducción',
    icon: 'DocumentTextIcon',
    content: `Este proyecto final integra los conocimientos adquiridos durante el curso de IT Governance, aplicando frameworks reconocidos internacionalmente como COBIT, ITIL e ISO 27000 para el diseño e implementación de un sistema de gobernanza de TI robusto y alineado con los objetivos estratégicos de la organización.
    
    El proyecto abarca desde la definición estratégica hasta la implementación operativa, incluyendo análisis de riesgos, planes de continuidad y gestión de servicios de TI.`,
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
    content: `Proveer servicios de tecnología de información confiables, seguros y alineados con los objetivos estratégicos de la organización, garantizando la continuidad operativa y la generación de valor para todos los stakeholders.`,
  },
  {
    id: 'vision',
    title: 'Visión',
    icon: 'EyeIcon',
    content: `Ser reconocidos como un área de TI de clase mundial, caracterizada por la excelencia en la prestación de servicios, la innovación tecnológica y el alineamiento estratégico con el negocio, contribuyendo significativamente al logro de los objetivos organizacionales.`,
  },
  {
    id: 'valores',
    title: 'Valores',
    icon: 'HeartIcon',
    content: `• Integridad: Actuamos con honestidad y transparencia en todas nuestras operaciones
    • Excelencia: Buscamos la mejora continua en todos nuestros procesos y servicios
    • Innovación: Adoptamos nuevas tecnologías y metodologías para crear valor
    • Colaboración: Trabajamos en equipo con todas las áreas de la organización
    • Responsabilidad: Asumimos el compromiso de proteger los activos de información`,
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
    documentUrl: '/documents/project/metas-corporativas.pdf',
    tags: ['COBIT', 'Balanced Scorecard', 'Estrategia'],
    status: 'available',
  },
  {
    id: 'metas-it',
    title: 'Metas IT (COBIT)',
    description:
      'Metas de TI derivadas de las metas corporativas, organizadas por dimensión del Balanced Scorecard',
    category: 'strategic',
    documentUrl: '/documents/project/metas-it.pdf',
    tags: ['COBIT', 'IT Goals', 'Balanced Scorecard'],
    status: 'pending',
  },
  {
    id: 'cascada-metas',
    title: 'Cascada de Metas',
    description:
      'Mapeo de relaciones primarias y secundarias entre metas corporativas y metas de IT según COBIT',
    category: 'strategic',
    documentUrl: '/documents/project/cascada-metas.pdf',
    tags: ['COBIT', 'Mapeo', 'Alineamiento'],
    status: 'available',
  },
  {
    id: 'mapa-estrategico',
    title: 'Mapa Estratégico (Balanced Scorecard)',
    description:
      'Mapa estratégico desarrollado con COBIT, integrando una meta corporativa y una meta de IT',
    category: 'strategic',
    documentUrl: '/documents/project/mapa-estrategico.pdf',
    tags: ['COBIT', 'BSC', 'Estrategia'],
    status: 'pending',
  },

  // Documentación Técnica
  {
    id: 'caso-negocio',
    title: 'Caso de Negocio',
    description:
      'Documento formal que justifica la inversión en el proyecto de gobernanza de TI',
    category: 'technical',
    documentUrl: '/documents/project/caso-negocio.pdf',
    tags: ['Business Case', 'ROI', 'Justificación'],
    status: 'available',
  },
  {
    id: 'cedula-servicio',
    title: 'Cédula de Servicio (ITIL)',
    description:
      'Cédula de servicio completa desarrollada según las mejores prácticas de ITIL',
    category: 'technical',
    documentUrl: '/documents/project/cedula-servicio.pdf',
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
    title: 'BIA Táctico - Proceso 1',
    description:
      'Análisis de Impacto al Negocio a nivel táctico del primer proceso crítico',
    category: 'analysis',
    documentUrl: '/documents/project/bia-tactico-1.pdf',
    tags: ['BIA', 'Continuidad', 'Análisis'],
    status: 'available',
  },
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
