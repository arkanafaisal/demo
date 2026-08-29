module.exports = {
  apps: [{
    name: 'opetcasuals',
    script: './index.js',
    instances: 1,
    exec_mode: 'fork',
    autorestart: true,
    max_restarts: 10,       // Max restarts before stopping (prevents infinite crash loops)
    max_memory_restart: '300M' // Restart if RAM exceeds 300MB
  }]
};
