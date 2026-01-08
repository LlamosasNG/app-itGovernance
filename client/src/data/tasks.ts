import type { Task } from '../types'

export const tasksData: Task[] = [
  {
    id: 1,
    title: 'Cuadro Comparativo',
    description:
      'Cuadro comparativo en donde se definen 5 características de gobierno corporativo y 5 características de gobierno de IT',
    module: 'Departamental 1',
    week: 4,
    status: 'completed',
    dueDate: '17 Sep 2025',
    documentUrl: '/documents/tasks/cuadro-comparativo.pdf',
    tags: ['Investigación', 'Gobierno Corporativo', 'Gobierno de IT'],
  },
  {
    id: 2,
    title: 'Principio 1 de COBIT',
    description: `Desarrollo de los siguientes puntos, enfocados a la empresa Marti:
    • Identificar partes interesadas
    • Identificar 3 necesidades de cada parte interesada
    • Proponer estrategias para solventar las necesidades detectadas`,
    module: 'Departamental 1',
    week: 4,
    status: 'completed',
    dueDate: '19 Sep 2025',
    documentUrl: '/documents/tasks/actividad-principio1.pdf',
    tags: ['COBIT', 'Principio 1', 'Partes Interesadas'],
  },
  {
    id: 3,
    title: 'Balanced Scorecard',
    description: `Desarrollo de los siguientes puntos, enfocados a una empresa de Ciberseguridad:
      • Nombre de la empresa
      • Misión
      • Visión
      • Valores
      • Metas corporativas
      • Mapa estratégico
      • Cascada de metas (relación primaria y secundaria)`,
    module: 'Departamental 1',
    week: 6,
    status: 'completed',
    dueDate: '1 Oct 2025',
    documentUrl: '/documents/tasks/balanced-scorecard.pdf',
    tags: ['Balanced Scorecard', 'Estrategia', 'Ciberseguridad'],
  },
  {
    id: 4,
    title: 'Caso de Negocio',
    description:
      'Desarrollo del caso de negocio con información referente al servicio de Ciberseguridad',
    module: 'Departamental 1',
    week: 7,
    status: 'completed',
    dueDate: '7 Oct 2025',
    documentUrl: '/documents/tasks/caso-negocio.pdf',
    tags: ['Caso de Negocio', 'Ciberseguridad'],
  },
  {
    id: 5,
    title: 'Organizador Gráfico de Ramses Llamosas',
    description: `Desarrollo de un organizador gráfico, que contiene los siguientes elementos:
    • Definición de información
    • Tipos de información
    • Características de la información
    • Definición de sistemas de información
    • Tipos de sistemas de información
    • Referencias
    `,
    module: 'Departamental 2',
    week: 12,
    status: 'completed',
    dueDate: '10 Nov 2025',
    documentUrl: '/documents/tasks/organizador-grafico-ng.pdf',
    tags: ['Organizador Gráfico', 'Información', 'Sistemas de Información'],
  },
  {
    id: 6,
    title: 'Práctica Niveles de Servicio',
    description: `Desarrollo de la práctica de niveles de servicio.
    `,
    module: 'Departamental 2',
    week: 12,
    status: 'completed',
    dueDate: '12 Nov 2025',
    documentUrl: '/documents/tasks/practica-niveles-servicio.pdf',
    tags: ['Niveles de Servicio'],
  },
  {
    id: 7,
    title: 'Infografía sobre las TICs de Ramses Llamosas',
    description: `Desarrollo de una infografía sobre la historia de las TIC's, desde su origen hasta la actualidad`,
    module: 'Departamental 2',
    week: 12,
    status: 'completed',
    dueDate: '10 Nov 2025',
    documentUrl: '/documents/tasks/linea-tiempo-tics-ng.pdf',
    tags: ['Infografía', 'Historia', 'TICs'],
  },
  {
    id: 8,
    title: 'Práctica de Disponibilidad',
    description: `Desarrollo de la práctica de disponibilidad.`,
    module: 'Departamental 2',
    week: 13,
    status: 'completed',
    dueDate: '14 Nov 2025',
    documentUrl: '/documents/tasks/practica-disponibilidad.pdf',
    tags: ['Disponibilidad'],
  },
  {
    id: 9,
    title: 'Cédula de Servicio',
    description: `Desarrollo de la cédula correspondiente al servicio de Ciberseguridad`,
    module: 'Departamental 2',
    week: 13,
    status: 'completed',
    dueDate: '23 Nov 2025',
    documentUrl: '/documents/tasks/cedula-servicio.pdf',
    tags: ['Cédula de Servicio', 'Ciberseguridad'],
  },
  {
    id: 10,
    title: 'Estudio de Factibilidad',
    description: `Desarrollo del estudio de factibilidad correspondiente al servicio de Ciberseguridad`,
    module: 'Departamental 2',
    week: 15,
    status: 'completed',
    dueDate: '3 Dic 2025',
    documentUrl: '/documents/tasks/estudio-factibilidad.pdf',
    tags: ['Estudio de Factibilidad', 'Ciberseguridad'],
  },
  {
    id: 11,
    title: 'Tira Cómica',
    description: `Desarrollo de una tira cómica sobre el robo de identidad`,
    module: 'Departamental 2',
    week: 17,
    status: 'pending',
    dueDate: '21 Dic 2025',
    tags: ['Tira Cómica', 'Robo de Identidad'],
  },
  {
    id: 12,
    title: 'Infografía',
    description: `Desarrollo de una infografía sobre delitos informáticos, incluir:
    • Definición
    • Tipos
    • Ejemplos
    • Referencias`,
    module: 'Departamental 2',
    week: 17,
    status: 'pending',
    dueDate: '21 Dic 2025',
    tags: ['Infografía', 'Delitos Informáticos'],
  },
]
