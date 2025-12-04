import { useMemo } from 'react'
import { useStore } from '../store/useStore'
import { format, eachDayOfInterval, startOfMonth, endOfMonth, addMonths } from 'date-fns'

export default function GanttChart() {
  const { tasks, selectedProject, projects } = useStore()
  const project = projects.find((p) => p.id === selectedProject)
  const projectTasks = tasks.filter((t) => t.projectId === selectedProject)

  const { dateRange, dayWidth } = useMemo(() => {
    if (!project) return { dateRange: [], dayWidth: 40 }

    const start = startOfMonth(new Date(project.startDate))
    const end = endOfMonth(addMonths(new Date(project.endDate), 0))
    const dateRange = eachDayOfInterval({ start, end })
    const dayWidth = Math.max(40, Math.min(80, 1200 / dateRange.length))

    return { dateRange, dayWidth }
  }, [project])

  if (!project) return null

  const getTaskPosition = (startDate: string, endDate: string) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    const projectStart = new Date(dateRange[0])

    const startOffset = Math.floor((start.getTime() - projectStart.getTime()) / (1000 * 60 * 60 * 24))
    const duration = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1

    return {
      left: startOffset * dayWidth,
      width: duration * dayWidth,
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done':
        return 'bg-green-500'
      case 'in-progress':
        return 'bg-blue-500'
      default:
        return 'bg-gray-400'
    }
  }

  return (
    <div className="bg-white rounded-lg border overflow-hidden">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold text-gray-900">Gantt Chart</h2>
      </div>
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          {/* Timeline Header */}
          <div className="flex border-b bg-gray-50">
            <div className="w-48 flex-shrink-0 p-3 font-medium text-gray-700 border-r">
              Task Name
            </div>
            <div className="flex">
              {dateRange.map((date, index) => (
                <div
                  key={index}
                  className="border-r text-center flex-shrink-0"
                  style={{ width: dayWidth }}
                >
                  <div className="text-xs font-medium text-gray-600 p-1">
                    {format(date, 'MMM d')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Task Rows */}
          {projectTasks.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No tasks to display
            </div>
          ) : (
            <div>
              {projectTasks.map((task) => {
                const position = getTaskPosition(task.startDate, task.endDate)
                return (
                  <div key={task.id} className="flex border-b hover:bg-gray-50">
                    <div className="w-48 flex-shrink-0 p-3 border-r">
                      <div className="text-sm font-medium text-gray-900 truncate">
                        {task.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {task.assignee || 'Unassigned'}
                      </div>
                    </div>
                    <div className="relative flex-1" style={{ height: '60px' }}>
                      <div
                        className={`absolute top-1/2 -translate-y-1/2 h-8 rounded ${getStatusColor(
                          task.status
                        )} flex items-center px-3`}
                        style={{
                          left: position.left,
                          width: position.width,
                        }}
                      >
                        <span className="text-white text-xs font-medium truncate">
                          {task.name}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
