import {
  ArrowDownTrayIcon,
  ArrowPathIcon,
  BriefcaseIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  CubeIcon,
  DocumentChartBarIcon,
  EyeIcon,
  MapIcon,
  ShieldExclamationIcon,
} from '@heroicons/react/24/solid'
import type { ProjectDocument } from '../types'

interface ProjectDocumentCardProps {
  document: ProjectDocument
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ChartBarIcon,
  MapIcon,
  BriefcaseIcon,
  ClipboardDocumentListIcon,
  CubeIcon,
  ShieldExclamationIcon,
  DocumentChartBarIcon,
  ArrowPathIcon,
}

const categoryConfig = {
  strategic: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    gradient: 'from-purple-500 to-pink-500',
    tagColor: 'bg-purple-100 text-purple-700',
  },
  technical: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    gradient: 'from-green-500 to-emerald-500',
    tagColor: 'bg-green-100 text-green-700',
  },
  analysis: {
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    gradient: 'from-orange-500 to-amber-500',
    tagColor: 'bg-orange-100 text-orange-700',
  },
}

export default function ProjectDocumentCard({
  document,
}: ProjectDocumentCardProps) {
  const config = categoryConfig[document.category]
  const IconComponent = iconMap[getIconForDocument(document.id)] || ChartBarIcon

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Card Header */}
      <div className={`p-6 border-b ${config.border} ${config.bg}`}>
        <div className="flex items-start gap-3 mb-3">
          <div
            className={`w-12 h-12 bg-linear-to-br ${config.gradient} rounded-lg flex items-center justify-center shadow-md`} //flex-shrink-0
          >
            <IconComponent className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-slate-800 leading-tight">
              {document.title}
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              {document.description}
            </p>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 bg-slate-50">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {document.tags.map((tag, index) => (
            <span
              key={index}
              className={`px-3 py-1 text-xs font-medium rounded-full ${config.tagColor}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Status Badge */}
        <div className="mb-4">
          {document.status === 'available' ? (
            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full border border-green-200">
              ✓ Disponible
            </span>
          ) : (
            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full border border-yellow-200">
              ⏳ Pendiente
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          {document.documentUrl && document.status === 'available' ? (
            <>
              <a
                href={document.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <EyeIcon className="w-4 h-4" />
                Ver Documento
              </a>
              <a
                href={document.documentUrl}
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
              <EyeIcon className="w-4 h-4" />
              Documento Pendiente
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// Helper function to map document IDs to icons
function getIconForDocument(id: string): string {
  const iconMapping: Record<string, string> = {
    'metas-corporativas': 'ChartBarIcon',
    'metas-it': 'ChartBarIcon',
    'cascada-metas': 'ChartBarIcon',
    'mapa-estrategico': 'MapIcon',
    'caso-negocio': 'BriefcaseIcon',
    'cedula-servicio': 'ClipboardDocumentListIcon',
    'inventario-activos': 'CubeIcon',
    'matriz-riesgos': 'ShieldExclamationIcon',
    'bia-tactico-1': 'DocumentChartBarIcon',
    'bia-tactico-2': 'DocumentChartBarIcon',
    'bia-tactico-3': 'DocumentChartBarIcon',
    'bia-operacional': 'DocumentChartBarIcon',
    'plan-continuidad': 'ArrowPathIcon',
  }

  return iconMapping[id] || 'ChartBarIcon'
}
