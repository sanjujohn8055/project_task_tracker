import { useState } from 'react'
import { useStore } from '../store/useStore'
import { Plus, CheckCircle2, Circle, Clock, Trash2 } from 'lucide-react'
import TaskModal from './TaskModal'
import { Task } from '../types'

export default function TaskList() {
  const { tasks, selectedProject, deleteTask, updateTask } = useStore()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const projectTasks = tasks.filter((t) => t.projectId === selectedProject)

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'done':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-600" />
      default:
        return <Circle className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'done':
        return 'bg-green-100 text-green-800'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-white rounded-lg border">
      <div className="p-4 border-b flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Tasks</h2>
        <button
          onClick={() => {
            setEditingTask(null)
            setIsModalOpen(true)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>
      <div className="p-4">
        {projectTasks.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No tasks yet</p>
        ) : (
          <div className="space-y-3">
            {projectTasks.map((task) => (
              <div
                key={task.id}
                className="border rounded-lg p-4 group"
              >
                <div className="flex items-start gap-3">
                  {getStatusIcon(task.status)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium text-gray-900">{task.name}</h3>
                      <button
                        onClick={() => {
                          if (confirm('Delete this task?')) {
                            deleteTask(task.id)
                          }
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {task.description && (
                      <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-3 mt-3">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                          task.status
                        )}`}
                      >
                        {task.status.replace('-', ' ').toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(task.startDate).toLocaleDateString()} -{' '}
                        {new Date(task.endDate).toLocaleDateString()}
                      </span>
                      {task.assignee && (
                        <span className="text-xs text-gray-500">
                          Assignee: {task.assignee}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingTask(null)
        }}
        task={editingTask}
      />
    </div>
  )
}
