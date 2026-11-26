/**
 * PM2 process file for VPS.
 * Uses `next start` (not standalone) so Prisma/SQLite engines resolve reliably.
 */
module.exports = {
  apps: [
    {
      name: "vinfast-cnx",
      cwd: "/var/www/vinfast-cnx",
      script: "node_modules/next/dist/bin/next",
      args: "start -H 127.0.0.1 -p 3000",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: "3000",
        HOSTNAME: "127.0.0.1",
      },
      // Load project .env into the process
      node_args: "--env-file=/var/www/vinfast-cnx/.env",
    },
  ],
};
