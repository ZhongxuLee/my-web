import { Router } from 'express'
import db from './db.js'
import { authMiddleware } from './auth.js'

export const postsRouter = Router()

// 公开：文章列表
postsRouter.get('/', (_req, res) => {
  const posts = db
    .prepare('SELECT id, title, summary, created_at FROM posts ORDER BY id DESC')
    .all()
  res.json(posts)
})

// 公开：文章详情
postsRouter.get('/:id', (req, res) => {
  const post = db
    .prepare('SELECT * FROM posts WHERE id = ?')
    .get(req.params.id)
  if (!post) {
    return res.status(404).json({ message: '文章不存在' })
  }
  res.json(post)
})

// 以下接口需要登录
postsRouter.post('/', authMiddleware, (req, res) => {
  const { title, summary = '', content = '' } = req.body || {}
  if (!title) {
    return res.status(400).json({ message: '标题不能为空' })
  }
  const info = db
    .prepare('INSERT INTO posts (title, summary, content) VALUES (?, ?, ?)')
    .run(title, summary, content)
  const post = db
    .prepare('SELECT * FROM posts WHERE id = ?')
    .get(info.lastInsertRowid)
  res.status(201).json(post)
})

postsRouter.put('/:id', authMiddleware, (req, res) => {
  const { title, summary = '', content = '' } = req.body || {}
  if (!title) {
    return res.status(400).json({ message: '标题不能为空' })
  }
  db.prepare(
    "UPDATE posts SET title = ?, summary = ?, content = ?, updated_at = datetime('now', 'localtime') WHERE id = ?"
  ).run(title, summary, content, req.params.id)
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id)
  res.json(post)
})

postsRouter.delete('/:id', authMiddleware, (req, res) => {
  db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id)
  res.json({ message: '删除成功' })
})
