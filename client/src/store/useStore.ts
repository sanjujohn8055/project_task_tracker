import { create } from 'zustand'
import { Project, Task } from '../types'

interface Store {
  projects: Project[]
  tasks: Task[]
  selectedProject: string | null
  setSelectedProject: (id: string | null) => void
  fetchProjects: () => Promise<void>
  fetchTasks: () => Promise<void>
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => Promise<void>
  updateProject: (id: string, project: Partial<Project>) => Promise<void>
  deleteProject: (id: string) => Promise<void>
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => Promise<void>
  updateTask: (id: string, task: Partial<Task>) => Promise<void>
  deleteTask: (id: string) => Promise<void>
}

export const useStore = create<Store>((set, get) => ({
  projects: [],
  tasks: [],
  selectedProject: null,

  setSelectedProject: (id) => set({ selectedProject: id }),

  fetchProjects: async () => {
    try {
      const response = await fetch('/api/projects')
      const projects = await response.json()
      set({ projects })
    } catch (error) {
      console.error('Failed to fetch projects:', error)
    }
  },

  fetchTasks: async () => {
    try {
      const response = await fetch('/api/tasks')
      const tasks = await response.json()
      set({ tasks })
    } catch (error) {
      console.error('Failed to fetch tasks:', error)
    }
  },

  addProject: async (project) => {
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project),
      })
      const newProject = await response.json()
      set((state) => ({ projects: [...state.projects, newProject] }))
    } catch (error) {
      console.error('Failed to add project:', error)
    }
  },

  updateProject: async (id, project) => {
    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project),
      })
      const updatedProject = await response.json()
      set((state) => ({
        projects: state.projects.map((p) => (p.id === id ? updatedProject : p)),
      }))
    } catch (error) {
      console.error('Failed to update project:', error)
    }
  },

  deleteProject: async (id) => {
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' })
      set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
        tasks: state.tasks.filter((t) => t.projectId !== id),
        selectedProject: state.selectedProject === id ? null : state.selectedProject,
      }))
    } catch (error) {
      console.error('Failed to delete project:', error)
    }
  },

  addTask: async (task) => {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
      })
      const newTask = await response.json()
      set((state) => ({ tasks: [...state.tasks, newTask] }))
    } catch (error) {
      console.error('Failed to add task:', error)
    }
  },

  updateTask: async (id, task) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
      })
      const updatedTask = await response.json()
      set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? updatedTask : t)),
      }))
    } catch (error) {
      console.error('Failed to update task:', error)
    }
  },

  deleteTask: async (id) => {
    try {
      await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
      }))
    } catch (error) {
      console.error('Failed to delete task:', error)
    }
  },
}))
