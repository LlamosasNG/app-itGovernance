import { DocumentIcon } from '@heroicons/react/24/solid'
import TaskCard from '../components/TaskCard'
import { tasksData } from '../data/tasks'

export default function TasksView() {
  const tasks = tasksData

  const completedCount = tasks.filter((t) => t.status === 'completed').length
  const totalCount = tasks.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">
              Tareas del Semestre
            </h1>
            <p className="text-slate-600">
              Registro completo de todas las tareas realizadas durante el curso
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">
                {completedCount}/{totalCount}
              </p>
              <p className="text-sm text-slate-500">Completadas</p>
            </div>
            <div className="w-24 h-24">
              <svg className="transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  strokeDasharray={`${
                    (completedCount / totalCount) * 251.2
                  } 251.2`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient
                    id="gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>

      {/* Empty State for when no tasks */}
      {tasks.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 border border-slate-200 text-center">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <DocumentIcon className="w-12 h-12 text-slate-400" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            No hay tareas disponibles
          </h3>
          <p className="text-slate-600">
            Las tareas aparecerán aquí cuando estén disponibles
          </p>
        </div>
      )}
    </div>
  )
}
