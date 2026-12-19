# 个人网站

基于 Vue 3 + Node.js 的前后端分离个人网站，包含内容展示前台和后台管理。

## 技术栈

- **前端**：Vue 3、TypeScript、Vite、Vue Router、Pinia
- **后端**：Node.js、Express、TypeScript、SQLite（better-sqlite3）
- **鉴权**：JWT
- **部署**：Nginx 静态托管 + API 反向代理

## 目录结构

```
my-web/
├── client/          # 前端（Vue 3 + Vite）
│   └── src/
│       ├── views/   # 页面组件
│       ├── router/  # 路由配置
│       ├── store/   # Pinia 状态
│       └── api/     # 请求封装
├── server/          # 后端（Express + SQLite）
│   └── src/
│       ├── index.ts # 服务入口
│       ├── db.ts    # 数据库初始化
│       ├── auth.ts  # 鉴权
│       ├── posts.ts # 文章接口
│       └── works.ts # 作品接口
└── deploy/          # 部署相关文件
```

## 本地开发

### 1. 启动后端

```bash
cd server
cp .env.example .env   # 首次需要，然后修改 .env 里的密钥和账号
npm install
npm run dev            # 启动在 http://localhost:3000
```

### 2. 启动前端

```bash
cd client
npm install
npm run dev            # 启动在 http://localhost:5173
```

前端开发服务器已配置代理，`/api` 请求会自动转发到后端。

### 3. 后台管理

访问 `http://localhost:5173/admin`，使用 `.env` 中配置的账号登录
（默认 `admin` / `admin123`，生产环境务必修改）。

## 部署

详见 [deploy/部署说明.md](deploy/部署说明.md)

## 环境变量说明（server/.env）

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `PORT` | 后端服务端口 | `3000` |
| `JWT_SECRET` | JWT 签名密钥（务必改成随机串） | — |
| `ADMIN_USERNAME` | 后台管理员用户名 | `admin` |
| `ADMIN_PASSWORD` | 后台管理员密码 | `admin123` |
