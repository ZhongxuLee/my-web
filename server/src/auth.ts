import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { hashPassword } from './db.js'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import crypto from 'node:crypto'

const __dirname = dirname(fileURLToPath(import.meta.url))

// 用户凭证存储（简单文件存储，避免明文入库）
const USERS_FILE = join(__dirname, '..', '.users.json')
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret'

interface StoredUser {
  username: string
  salt: string
  hash: string
}

function loadUsers(): Record<string, StoredUser> {
  if (!fs.existsSync(USERS_FILE)) {
    return {}
  }
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'))
}

function saveUsers(users: Record<string, StoredUser>) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2))
}

// 首次启动时用环境变量初始化管理员账号
function ensureAdmin() {
  const users = loadUsers()
  const username = process.env.ADMIN_USERNAME || 'admin'
  if (users[username]) return

  const password = process.env.ADMIN_PASSWORD || 'admin123'
  const salt = crypto.randomBytes(16).toString('hex')
  users[username] = {
    username,
    salt,
    hash: hashPassword(password, salt),
  }
  saveUsers(users)
  console.log(`[auth] 已创建管理员账号: ${username}`)
}

function verifyPassword(user: StoredUser, password: string): boolean {
  return user.hash === hashPassword(password, user.salt)
}

export const authRouter = Router()

authRouter.post('/login', (req, res) => {
  const { username, password } = req.body || {}
  if (!username || !password) {
    return res.status(400).json({ message: '用户名和密码不能为空' })
  }

  const users = loadUsers()
  const user = users[username]
  if (!user || !verifyPassword(user, password)) {
    return res.status(401).json({ message: '用户名或密码错误' })
  }

  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '7d' })
  res.json({ token })
})

// 认证中间件
import type { NextFunction, Request, Response } from 'express'
export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: '未登录' })
  }
  const token = authHeader.slice(7)
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    ;(req as any).user = payload
    next()
  } catch {
    return res.status(401).json({ message: '登录已过期' })
  }
}

export { ensureAdmin }
