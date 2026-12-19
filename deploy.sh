#!/usr/bin/env bash
# 服务器部署脚本：拉取最新代码 -> 构建前端 -> 构建后端 -> 用 PM2 启动
# 用法: bash deploy.sh
set -e

echo "=== 1. 拉取最新代码 ==="
git pull origin main

echo "=== 2. 安装后端依赖并构建 ==="
cd server
npm install
npm run build

echo "=== 3. 检查 .env ==="
if [ ! -f .env ]; then
  cp .env.example .env
  echo "!!! 请先编辑 server/.env，修改 JWT_SECRET 和管理员密码，然后重新运行本脚本 !!!"
  exit 1
fi

echo "=== 4. 安装前端依赖并构建 ==="
cd ../client
npm install
npm run build

echo "=== 5. 用 PM2 启动/重启后端 ==="
cd ../server
if command -v pm2 &> /dev/null; then
  pm2 restart ecosystem.config.cjs 2>/dev/null || pm2 start ecosystem.config.cjs
  pm2 save
else
  echo "未检测到 pm2，正在全局安装..."
  npm install -g pm2
  pm2 start ecosystem.config.cjs
  pm2 save
fi

echo "=== 部署完成 ==="
pm2 status
