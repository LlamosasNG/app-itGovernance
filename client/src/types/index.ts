export type Task = {
  id: number
  title: string
  description: string
  module: string
  week: number
  status: 'completed' | 'in-progress' | 'pending'
  dueDate: string
  documentUrl?: string
  tags: string[]
}

export interface ProjectInfo {
  id: string
  title: string
  content: string
  icon: string
}

export interface ProjectDocument {
  id: string
  title: string
  description: string
  category: 'strategic' | 'technical' | 'analysis'
  documentUrl?: string
  tags: string[]
  status: 'available' | 'pending'
}
