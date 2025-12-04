import { Router } from 'express'
import { nanoid } from 'nanoid'
import db from '../db/database.js'

const router = Router()

// Get all tasks
router.get('/', (req, res) => {
  try {
    const tasks = db.prepare('SELECT * FROM tasks ORDER BY createdAt DESC').all()
    const parsedTasks = tasks.map((task: any) => ({
      ...task,
      dependencies: task.dependencies ? JSON.parse(task.dependencies) : [],
    }))
    res.json(parsedTasks)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' })
  }
})

// Get tasks by project
router.get('/project/:projectId', (req, res) => {
  try {
    const tasks = db.prepare('SELECT * FROM tasks WHERE projectId = ? ORDER BY startDate').all(req.params.projectId)
    const parsedTasks = tasks.map((task: any) => ({
      ...task,
      dependencies: task.dependencies ? JSON.parse(task.dependencies) : [],
    }))
    res.json(parsedTasks)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' })
  }
})

// Create task
router.post('/', (req, res) => {
  try {
    const { projectId, name, description, startDate, endDate, status, assignee, dependencies } = req.body
    const id = nanoid()
    const createdAt = new Date().toISOString()

    const stmt = db.prepare(`
      INSERT INTO tasks (id, projectId, name, description, startDate, endDate, status, assignee, dependencies, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)

    stmt.run(
      id,
      projectId,
      name,
      description || '',
      startDate,
      endDate,
      status,
      assignee || null,
      JSON.stringify(dependencies || []),
      createdAt
    )

    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as any
    res.status(201).json({
      ...task,
      dependencies: task.dependencies ? JSON.parse(task.dependencies) : [],
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' })
  }
})

// Update task
router.put('/:id', (req, res) => {
  try {
    const { name, description, startDate, endDate, status, assignee, dependencies } = req.body

    const stmt = db.prepare(`
      UPDATE tasks
      SET name = ?, description = ?, startDate = ?, endDate = ?, status = ?, assignee = ?, dependencies = ?
      WHERE id = ?
    `)

    stmt.run(
      name,
      description,
      startDate,
      endDate,
      status,
      assignee || null,
      JSON.stringify(dependencies || []),
      req.params.id
    )

    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id) as any
    res.json({
      ...task,
      dependencies: task.dependencies ? JSON.parse(task.dependencies) : [],
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' })
  }
})

// Delete task
router.delete('/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM tasks WHERE id = ?').run(req.params.id)
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' })
  }
})

export default router
