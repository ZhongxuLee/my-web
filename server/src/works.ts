import { Router } from 'express'
import db from './db.js'
import { authMiddleware } from './auth.js'

export const worksRouter = Router()

// 公开：作品列表
worksRouter.get('/', (_req, res) => {
  const works = db
    .prepare('SELECT * FROM works ORDER BY id DESC')
    .all()
  res.json(works)
})

worksRouter.post('/', authMiddleware, (req, res) => {
  const { title, description = '', url = '' } = req.body || {}
  if (!title) {
    return res.status(400).json({ message: '标题不能为空' })
  }
  const info = db
    .prepare('INSERT INTO works (title, description, url) VALUES (?, ?, ?)')
    .run(title, description, url)
  const work = db
    .prepare('SELECT * FROM works WHERE id = ?')
    .get(info.lastInsertRowid)
  res.status(201).json(work)
})

worksRouter.put('/:id', authMiddleware, (req, res) => {
  const { title, description = '', url = '' } = req.body || {}
  if (!title) {
    return res.status(400).json({ message: '标题不能为空' })
  }
  db.prepare('UPDATE works SET title = ?, description = ?, url = ? WHERE id = ?').run(
    title,
    description,
    url,
    req.params.id
  )
  const work = db.prepare('SELECT * FROM works WHERE id = ?').get(req.params.id)
  res.json(work)
})

worksRouter.delete('/:id', authMiddleware, (req, res) => {
  db.prepare('DELETE FROM works WHERE id = ?').run(req.params.id)
  res.json({ message: '删除成功' })
})
