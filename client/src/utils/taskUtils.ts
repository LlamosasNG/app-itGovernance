import type { Task } from '../types'

/**
 * Filtra tareas por estado
 */
export const filterTasksByStatus = (
  tasks: Task[],
  status: Task['status']
): Task[] => {
  return tasks.filter((task) => task.status === status)
}

/**
 * Calcula el porcentaje de tareas completadas
 */
export const calculateCompletionPercentage = (tasks: Task[]): number => {
  if (tasks.length === 0) return 0
  const completed = filterTasksByStatus(tasks, 'completed').length
  return Math.round((completed / tasks.length) * 100)
}

/**
 * Obtiene las tareas completadas más recientes
 */
export const getRecentCompletedTasks = (
  tasks: Task[],
  limit: number = 4
): Task[] => {
  return [...tasks]
    .filter((task) => task.status === 'completed')
    .slice(0, limit)
    .reverse()
}

/**
 * Obtiene estadísticas generales de las tareas
 */
export const getTaskStatistics = (tasks: Task[]) => {
  const completed = filterTasksByStatus(tasks, 'completed')
  const inProgress = filterTasksByStatus(tasks, 'in-progress')
  const pending = filterTasksByStatus(tasks, 'pending')
  const total = tasks.length

  return {
    completed: completed.length,
    inProgress: inProgress.length,
    pending: pending.length,
    total,
    completedPercentage: calculateCompletionPercentage(tasks),
    inProgressPercentage: Math.round((inProgress.length / total) * 100),
    pendingPercentage: Math.round((pending.length / total) * 100),
  }
}

/**
 * Configuración de estilos por estado de tarea
 */
export const getStatusConfig = (status: Task['status']) => {
  const configs = {
    completed: {
      color: 'bg-green-100 text-green-700 border-green-200',
      icon: '✓',
      label: 'Completada',
      gradient: 'from-green-500 to-emerald-500',
    },
    'in-progress': {
      color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      icon: '⏳',
      label: 'En Progreso',
      gradient: 'from-yellow-500 to-orange-500',
    },
    pending: {
      color: 'bg-slate-100 text-slate-700 border-slate-200',
      icon: '○',
      label: 'Pendiente',
      gradient: 'from-slate-400 to-slate-500',
    },
  }

  return configs[status]
}
