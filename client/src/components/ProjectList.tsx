import { useState } from 'react'
import { useStore } from '../store/useStore'
import { Plus, Folder, Trash2 } from 'lucide-react'
import ProjectModal from './ProjectModal'

export default function ProjectList() {
  const { projects, selectedProject, setSelectedProject, deleteProject } = useStore()
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="bg-white rounded-lg border">
      <div className="p-4 border-b flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Projects</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
          title="Add Project"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
      <div className="p-2">
        {projects.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No projects yet</p>
        ) : (
          <div className="space-y-1">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer group ${
                  selectedProject === project.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedProject(project.id)}
              >
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: project.color }}
                />
                <Folder className="w-5 h-5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{project.name}</p>
                  <p className="text-xs text-gray-500 truncate">
                    {project.description}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    if (confirm('Delete this project and all its tasks?')) {
                      deleteProject(project.id)
                    }
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-red-600 hover:bg-red-50 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
