import { Router } from 'express'
import { nanoid } from 'nanoid'
import db from '../db/database.js'

const router = Router()

// Get all projects
router.get('/', (req, res) => {
  try {
    const projects = db.prepare('SELECT * FROM projects ORDER BY createdAt DESC').all()
    res.json(projects)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' })
  }
})

// Get project by ID
router.get('/:id', (req, res) => {
  try {
    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id)
    if (!project) {
      return res.status(404).json({ error: 'Project not found' })
    }
    res.json(project)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project' })
  }
})

// Create project
router.post('/', (req, res) => {
  try {
    const { name, description, startDate, endDate, color } = req.body
    const id = nanoid()
    const createdAt = new Date().toISOString()

    const stmt = db.prepare(`
      INSERT INTO projects (id, name, description, startDate, endDate, color, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)

    stmt.run(id, name, description || '', startDate, endDate, color, createdAt)

    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(id)
    res.status(201).json(project)
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project' })
  }
})

// Update project
router.put('/:id', (req, res) => {
  try {
    const { name, description, startDate, endDate, color } = req.body
    const stmt = db.prepare(`
      UPDATE projects
      SET name = ?, description = ?, startDate = ?, endDate = ?, color = ?
      WHERE id = ?
    `)

    stmt.run(name, description, startDate, endDate, color, req.params.id)

    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id)
    res.json(project)
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' })
  }
})

// Delete project
router.delete('/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM tasks WHERE projectId = ?').run(req.params.id)
    db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id)
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project' })
  }
})

export default router
