module.exports = {
  apps: [
    {
      name: 'nova-traducoes',
      script: './server/index.js',
      cwd: '/var/www/nova-traducoes',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
    },
  ],
}