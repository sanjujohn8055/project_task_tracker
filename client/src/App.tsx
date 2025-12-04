import { useEffect } from 'react'
import { useStore } from './store/useStore'
import Header from './components/Header'
import ProjectList from './components/ProjectList'
import GanttChart from './components/GanttChart'
import TaskList from './components/TaskList'

function App() {
  const { fetchProjects, fetchTasks, selectedProject } = useStore()

  useEffect(() => {
    fetchProjects()
    fetchTasks()
  }, [fetchProjects, fetchTasks])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <ProjectList />
          </div>
          <div className="lg:col-span-3">
            {selectedProject ? (
              <div className="space-y-6">
                <GanttChart />
                <TaskList />
              </div>
            ) : (
              <div className="bg-white rounded-lg border p-12 text-center">
                <p className="text-gray-500 text-lg">
                  Select a project to view tasks and Gantt chart
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
