export interface Project {
  id: string
  name: string
  description: string
  startDate: string
  endDate: string
  color: string
  createdAt: string
}

export interface Task {
  id: string
  projectId: string
  name: string
  description: string
  startDate: string
  endDate: string
  status: 'todo' | 'in-progress' | 'done'
  assignee?: string
  dependencies: string[]
  createdAt: string
}

export type TaskStatus = Task['status']
