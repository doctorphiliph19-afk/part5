import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://localhost:5179',
    headless: true,
  },
  webServer: [
    {
      command: 'npm run dev:backend',
      url: 'http://localhost:3003',
      reuseExistingServer: true,
      timeout: 120000,
    },
    {
      command: 'npm run dev -- --host localhost --port 5179',
      url: 'http://localhost:5179',
      reuseExistingServer: true,
      timeout: 120000,
    },
  ],
})
