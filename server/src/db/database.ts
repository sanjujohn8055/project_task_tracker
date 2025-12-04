import Database from 'better-sqlite3'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const db = new Database(join(__dirname, '../../data.db'))

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      startDate TEXT NOT NULL,
      endDate TEXT NOT NULL,
      color TEXT NOT NULL,
      createdAt TEXT NOT NULL
    )
  `)

  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      projectId TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      startDate TEXT NOT NULL,
      endDate TEXT NOT NULL,
      status TEXT NOT NULL,
      assignee TEXT,
      dependencies TEXT,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (projectId) REFERENCES projects(id) ON DELETE CASCADE
    )
  `)

  // Add sample data if database is empty
  const projectCount = db.prepare('SELECT COUNT(*) as count FROM projects').get() as { count: number }
  
  if (projectCount.count === 0) {
    const now = new Date().toISOString()
    const today = new Date()
    const nextMonth = new Date(today)
    nextMonth.setMonth(today.getMonth() + 1)
    const twoMonths = new Date(today)
    twoMonths.setMonth(today.getMonth() + 2)

    // Sample Project 1
    db.prepare(`
      INSERT INTO projects (id, name, description, startDate, endDate, color, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      'sample-project-1',
      'Website Redesign',
      'Complete overhaul of company website',
      today.toISOString().split('T')[0],
      nextMonth.toISOString().split('T')[0],
      '#3b82f6',
      now
    )

    // Sample Project 2
    db.prepare(`
      INSERT INTO projects (id, name, description, startDate, endDate, color, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      'sample-project-2',
      'Mobile App Development',
      'Build iOS and Android mobile application',
      today.toISOString().split('T')[0],
      twoMonths.toISOString().split('T')[0],
      '#10b981',
      now
    )

    // Tasks for Project 1
    const tasks1 = [
      { id: 'task-1', name: 'Requirements Gathering', days: 0, duration: 5, status: 'done', assignee: 'John Doe', deps: [] },
      { id: 'task-2', name: 'UI/UX Design', days: 5, duration: 10, status: 'done', assignee: 'Jane Smith', deps: ['task-1'] },
      { id: 'task-3', name: 'Frontend Development', days: 15, duration: 12, status: 'in-progress', assignee: 'Mike Johnson', deps: ['task-2'] },
      { id: 'task-4', name: 'Backend API', days: 15, duration: 10, status: 'in-progress', assignee: 'Sarah Williams', deps: ['task-2'] },
      { id: 'task-5', name: 'Testing & QA', days: 27, duration: 5, status: 'todo', assignee: 'Tom Brown', deps: ['task-3', 'task-4'] },
    ]

    tasks1.forEach(task => {
      const startDate = new Date(today)
      startDate.setDate(today.getDate() + task.days)
      const endDate = new Date(startDate)
      endDate.setDate(startDate.getDate() + task.duration)

      db.prepare(`
        INSERT INTO tasks (id, projectId, name, description, startDate, endDate, status, assignee, dependencies, createdAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        task.id,
        'sample-project-1',
        task.name,
        '',
        startDate.toISOString().split('T')[0],
        endDate.toISOString().split('T')[0],
        task.status,
        task.assignee,
        JSON.stringify(task.deps),
        now
      )
    })

    // Tasks for Project 2
    const tasks2 = [
      { id: 'task-6', name: 'Project Setup', days: 0, duration: 3, status: 'done', assignee: 'Alice Cooper', deps: [] },
      { id: 'task-7', name: 'Design System', days: 3, duration: 7, status: 'in-progress', assignee: 'Bob Martin', deps: ['task-6'] },
      { id: 'task-8', name: 'iOS Development', days: 10, duration: 20, status: 'todo', assignee: 'Carol White', deps: ['task-7'] },
      { id: 'task-9', name: 'Android Development', days: 10, duration: 20, status: 'todo', assignee: 'David Lee', deps: ['task-7'] },
      { id: 'task-10', name: 'App Store Deployment', days: 30, duration: 5, status: 'todo', assignee: 'Eve Davis', deps: ['task-8', 'task-9'] },
    ]

    tasks2.forEach(task => {
      const startDate = new Date(today)
      startDate.setDate(today.getDate() + task.days)
      const endDate = new Date(startDate)
      endDate.setDate(startDate.getDate() + task.duration)

      db.prepare(`
        INSERT INTO tasks (id, projectId, name, description, startDate, endDate, status, assignee, dependencies, createdAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        task.id,
        'sample-project-2',
        task.name,
        '',
        startDate.toISOString().split('T')[0],
        endDate.toISOString().split('T')[0],
        task.status,
        task.assignee,
        JSON.stringify(task.deps),
        now
      )
    })

    console.log('Sample data added')
  }

  console.log('Database initialized')
}

export default db
