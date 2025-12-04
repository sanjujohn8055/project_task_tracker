import { LayoutDashboard } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Project & Task Tracker
            </h1>
            <p className="text-sm text-gray-600">
              Manage projects with interactive Gantt charts
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
