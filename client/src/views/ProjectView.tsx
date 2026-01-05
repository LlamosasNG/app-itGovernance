import {
  ChartBarIcon,
  DocumentTextIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/solid'
import { useState } from 'react'
import ProjectDocumentCard from '../components/ProjectDocumentCard'
import ProjectInfoCard from '../components/ProjectInfoCard'
import { projectDocuments, projectInfo } from '../data/project'

type TabType = 'info' | 'strategic' | 'technical'

export default function ProjectView() {
  const [activeTab, setActiveTab] = useState<TabType>('info')

  const strategicDocs = projectDocuments.filter(
    (doc) => doc.category === 'strategic'
  )
  const technicalDocs = projectDocuments.filter(
    (doc) => doc.category === 'technical'
  )
  const analysisDocs = projectDocuments.filter(
    (doc) => doc.category === 'analysis'
  )

  const tabs = [
    {
      id: 'info' as TabType,
      label: 'Información General',
      icon: InformationCircleIcon,
      count: projectInfo.length,
    },
    {
      id: 'strategic' as TabType,
      label: 'Documentación Estratégica',
      icon: ChartBarIcon,
      count: strategicDocs.length,
    },
    {
      id: 'technical' as TabType,
      label: 'Documentación Técnica',
      icon: DocumentTextIcon,
      count: technicalDocs.length + analysisDocs.length,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-linear-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-2xl shadow-2xl p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
            <DocumentTextIcon className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Proyecto Final</h1>
            <p className="text-blue-100 mt-1">
              IT Governance - Semestre 2026-1
            </p>
          </div>
        </div>
        <p className="text-white/90 leading-relaxed max-w-3xl">
          Implementación integral de un marco de gobernanza de TI utilizando
          COBIT, ITIL e ISO 27000, alineado con los objetivos estratégicos de la
          organización.
        </p>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 p-2">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {/* Información General */}
        {activeTab === 'info' && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
              <p className="text-blue-800 text-sm">
                <strong>💡 Nota:</strong> Haz clic en cada sección para expandir
                y ver el contenido completo.
              </p>
            </div>
            {projectInfo.map((info) => (
              <ProjectInfoCard key={info.id} info={info} />
            ))}
          </div>
        )}

        {/* Documentación Estratégica */}
        {activeTab === 'strategic' && (
          <div className="space-y-6">
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-purple-900 mb-2">
                Documentación Estratégica
              </h2>
              <p className="text-purple-700">
                Metas corporativas y de TI desarrolladas con COBIT, alineadas
                con el Balanced Scorecard.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {strategicDocs.map((doc) => (
                <ProjectDocumentCard key={doc.id} document={doc} />
              ))}
            </div>
          </div>
        )}

        {/* Documentación Técnica y Análisis */}
        {activeTab === 'technical' && (
          <div className="space-y-6">
            {/* Documentación Técnica */}
            <div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
                <h2 className="text-2xl font-bold text-green-900 mb-2">
                  Documentación Técnica
                </h2>
                <p className="text-green-700">
                  Casos de negocio, cédulas de servicio ITIL e inventarios de
                  activos.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {technicalDocs.map((doc) => (
                  <ProjectDocumentCard key={doc.id} document={doc} />
                ))}
              </div>
            </div>

            {/* Análisis y Continuidad */}
            <div>
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-6">
                <h2 className="text-2xl font-bold text-orange-900 mb-2">
                  Análisis y Continuidad
                </h2>
                <p className="text-orange-700">
                  Análisis de riesgos, BIA (Business Impact Analysis) y planes
                  de continuidad.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {analysisDocs.map((doc) => (
                  <ProjectDocumentCard key={doc.id} document={doc} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
