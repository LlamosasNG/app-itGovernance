import {
  ClipboardDocumentIcon,
  ClockIcon,
  DocumentCheckIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/solid'
import { tasksData } from '../data/tasks'
import { getRecentCompletedTasks, getTaskStatistics } from '../utils/taskUtils'

export default function DashboardView() {
  const stats = getTaskStatistics(tasksData)
  const recentTasks = getRecentCompletedTasks(tasksData, 4)

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-linear-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-lg">
            <ClipboardDocumentIcon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Bienvenido a Nuestro Portafolio
            </h1>
            <p className="text-slate-600 mt-1">IT Governance</p>
          </div>
        </div>
        <p className="text-slate-700 leading-relaxed">
          Este portafolio documenta el trabajo y aprendizaje durante el curso de
          IT Governance. Aquí encontrarás todas las actividades, prácticas y
          proyecto final implementado a lo largo del semestre.
        </p>
        <p className="text-slate-700 leading-relaxed font-bold">
          Integrantes del equipo:
        </p>
        <ul className="list-disc list-inside text-slate-700 ml-6">
          <li>Gonzalez Llamosas Noe Ramses</li>
          <li>Rivera Mora Daniel</li>
        </ul>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Tareas Completadas */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800">Actividades</h3>
            <DocumentCheckIcon className="w-10 h-10 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-blue-600">
            {stats.completed}/{stats.total}
          </p>
          <p className="text-sm text-slate-500 mt-2">Completadas</p>
          <div className="w-full bg-slate-200 rounded-full h-2 mt-3">
            <div
              className="bg-linear-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${stats.completedPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* En Progreso */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800">En Progreso</h3>
            <ClockIcon className="w-10 h-10 text-yellow-600" />
          </div>
          <p className="text-3xl font-bold text-yellow-600">
            {stats.inProgress}
          </p>
          <p className="text-sm text-slate-500 mt-2">Actividades activas</p>
          <div className="w-full bg-slate-200 rounded-full h-2 mt-3">
            <div
              className="bg-linear-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${stats.inProgressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Pendientes */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800">Pendientes</h3>
            <ExclamationCircleIcon className="w-10 h-10 text-slate-600" />
          </div>
          <p className="text-3xl font-bold text-slate-600">{stats.pending}</p>
          <p className="text-sm text-slate-500 mt-2">Por completar</p>
          <div className="w-full bg-slate-200 rounded-full h-2 mt-3">
            <div
              className="bg-linear-to-r from-slate-400 to-slate-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${stats.pendingPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Actividades Completadas Recientes
        </h2>
        {recentTasks.length > 0 ? (
          <div className="space-y-4">
            {recentTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {task.title}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {task.module} • Semana {task.week} • {task.dueDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {task.tags.slice(0, 2).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                    ✓ Completada
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">
            No hay tareas completadas aún
          </div>
        )}
      </div>
    </div>
  )
}
