import {
  BookmarkIcon,
  DocumentTextIcon,
  HomeIcon,
} from '@heroicons/react/24/solid'
import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { tasksData } from '../data/tasks'
import { getTaskStatistics } from '../utils/taskUtils'

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  const stats = getTaskStatistics(tasksData)

  const navItems = [
    { path: '/', label: 'Inicio', icon: HomeIcon },
    { path: '/tasks', label: 'Actividades', icon: DocumentTextIcon },
    //{ path: '/practices', label: 'Prácticas', icon: BeakerIcon },
    { path: '/project', label: 'Proyecto Final', icon: BookmarkIcon },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo & Title */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors lg:hidden"
                aria-label="Toggle sidebar"
              >
                <svg
                  className="w-6 h-6 text-slate-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">IT</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800 leading-tight">
                    IT Governance
                  </h1>
                  <p className="text-xs text-slate-500">
                    Portafolio del Semestre
                  </p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center ${
                    isActive(item.path)
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <item.icon className="w-5 h-5 mr-2" />
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* User Info */}
            <div className="hidden sm:flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-800">
                  Estudiantes de ESCOM
                </p>
                <p className="text-xs text-slate-500">Semestre 2026-1</p>
              </div>
              <div className="w-10 h-10 bg-linear-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm">ES</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar - Mobile & Desktop */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white shadow-xl border-r border-slate-200 transition-transform duration-300 ease-in-out z-40 overflow-y-auto`}
        >
          <div className="p-6">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
              Navegación
            </h2>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() =>
                    window.innerWidth < 1024 && setSidebarOpen(false)
                  }
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                      : 'text-slate-700 hover:bg-slate-100 hover:translate-x-1'
                  }`}
                >
                  <item.icon className="w-6 h-6" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* Quick Stats */}
            <div className="mt-8 p-4 bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <h3 className="text-sm font-bold text-slate-700 mb-3">
                Progreso
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Actividades</span>
                  <span className="font-bold text-blue-600">
                    {stats.completed}/{stats.total}
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-linear-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${stats.completedPercentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-sm font-semibold text-slate-700">
                IT Governance - Portafolio Académico
              </p>
              <p className="text-xs text-slate-500 mt-1">Semestre 2026-1</p>
            </div>
            {/* <div className="flex items-center space-x-6 text-sm text-slate-600">
              <a href="#" className="hover:text-blue-600 transition-colors">
                Documentación
              </a>
              <a href="#" className="hover:text-blue-600 transition-colors">
                Recursos
              </a>
              <a href="#" className="hover:text-blue-600 transition-colors">
                Contacto
              </a>
            </div> */}
          </div>
        </div>
      </footer>
    </div>
  )
}
