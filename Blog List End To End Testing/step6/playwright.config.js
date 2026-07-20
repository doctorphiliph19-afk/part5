import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://localhost:5178',
    headless: true,
  },
  webServer: {
    command: 'npm run dev -- --host localhost --port 5178',
    url: 'http://localhost:5178',
    reuseExistingServer: true,
    timeout: 120000,
  },
})
