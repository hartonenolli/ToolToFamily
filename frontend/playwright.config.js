import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2etests',
  testMatch: '**/*.e2e.test.js',
  fullyParallel: false,
  reporter: 'list',

  use: {
    baseURL: 'http://localhost:5173',
    ...devices['Desktop Chrome'],
    headless: true,
  },

  webServer: {
    command: 'npm run dev -- --host 127.0.0.1',
    timeout: 30000,
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: !process.env.CI,
  },
})
