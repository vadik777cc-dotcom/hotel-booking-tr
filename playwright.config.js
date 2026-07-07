import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60000,
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3847',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'node src/server.js',
    port: 3847,
    reuseExistingServer: !process.env.CI,
    env: { ...process.env, NODE_ENV: 'test', SMTP_HOST: '' },
  },
});
