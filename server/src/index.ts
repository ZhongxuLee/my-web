import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { authRouter, ensureAdmin } from './auth.js'
import { postsRouter } from './posts.js'
import { worksRouter } from './works.js'

const app = express()
const PORT = Number(process.env.PORT) || 3000

app.use(cors())
app.use(express.json())

// 初始化管理员账号
ensureAdmin()

// 健康检查
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// 路由
app.use('/api/auth', authRouter)
app.use('/api/posts', postsRouter)
app.use('/api/works', worksRouter)

// 错误处理
app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error(err)
    res.status(500).json({ message: '服务器内部错误' })
  }
)

app.listen(PORT, () => {
  console.log(`服务已启动: http://localhost:${PORT}`)
})
