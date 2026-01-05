import {
  DocumentTextIcon,
  EyeIcon,
  FlagIcon,
  HeartIcon,
  RocketLaunchIcon,
  ServerIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon } from '@heroicons/react/24/solid'
import { useState } from 'react'
import type { ProjectInfo } from '../types'

interface ProjectInfoCardProps {
  info: ProjectInfo
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  DocumentTextIcon,
  FlagIcon,
  ServerIcon,
  RocketLaunchIcon,
  EyeIcon,
  HeartIcon,
}

export default function ProjectInfoCard({ info }: ProjectInfoCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const IconComponent = iconMap[info.icon] || DocumentTextIcon

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
            <IconComponent className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">{info.title}</h3>
        </div>
        <ChevronDownIcon
          className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? 'max-h-[1000px]' : 'max-h-0'
        }`}
      >
        <div className="px-6 pb-6 pt-2">
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-700 leading-relaxed whitespace-pre-line text-justify">
              {info.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
