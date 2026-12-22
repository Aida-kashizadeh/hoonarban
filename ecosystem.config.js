module.exports = {
  apps: [
    {
      name: 'hoonarban',
      cwd: '/root/hoonarban',
      script: 'npm',
      args: 'start',
      env: {
        NODE_ENV: 'production',
        PORT: '3001',
      },
    },
  ],
};
