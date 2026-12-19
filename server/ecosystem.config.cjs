// PM2 进程配置
module.exports = {
  apps: [
    {
      name: 'my-web-server',
      script: './dist/index.js',
      cwd: __dirname,
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
      },
      // 生产环境建议显式指定端口，或依赖 .env
      out_file: './logs/out.log',
      error_file: './logs/error.log',
      merge_logs: true,
      max_memory_restart: '300M',
      autorestart: true,
    },
  ],
}
