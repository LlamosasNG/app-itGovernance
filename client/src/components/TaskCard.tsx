import {
  ArrowDownTrayIcon,
  CalendarIcon,
  DocumentIcon,
  EyeIcon,
} from '@heroicons/react/24/solid'
import type { Task } from '../types'
import { getStatusConfig } from '../utils/taskUtils'

interface TaskCardProps {
  task: Task
}

export default function TaskCard({ task }: TaskCardProps) {
  const statusConfig = getStatusConfig(task.status)

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Card Header */}
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 bg-linear-to-br ${statusConfig.gradient} rounded-lg flex items-center justify-center shadow-md`}
            >
              <span className="text-white font-bold text-xl">{task.id}</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 leading-tight">
                {task.title}
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                {task.module} • Semana {task.week}
              </p>
            </div>
          </div>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line text-justify">
          {task.description}
        </p>
      </div>

      {/* Card Body */}
      <div className="p-6 bg-slate-50">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {task.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Info Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <CalendarIcon className="w-4 h-4" />
            <span>{task.dueDate}</span>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusConfig.color}`}
          >
            {statusConfig.icon} {statusConfig.label}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          {task.documentUrl ? (
            <>
              <a
                href={task.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <EyeIcon className="w-4 h-4" />
                Ver Documento
              </a>
              <a
                href={task.documentUrl}
                download
                className="px-4 py-2 bg-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-300 transition-colors flex items-center justify-center"
              >
                <ArrowDownTrayIcon className="w-4 h-4" />
              </a>
            </>
          ) : (
            <button
              disabled
              className="flex-1 px-4 py-2 bg-slate-100 text-slate-400 text-sm font-medium rounded-lg cursor-not-allowed flex items-center justify-center gap-2"
            >
              <DocumentIcon className="w-4 h-4" />
              Sin Documento
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
