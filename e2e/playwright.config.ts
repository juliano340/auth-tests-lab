import { defineConfig } from '@playwright/test'

export default defineConfig({
  retries: 1,
  use: {
    baseURL: 'http://localhost:5173',
  },
  webServer: {
    command:
      'npx concurrently --kill-others "npm -w backend run dev" "npm -w frontend run dev"',
    port: 5173,
    reuseExistingServer: true,
  },
  projects: [
    {
      name: 'setup',
      testMatch: 'auth.setup.ts',
    },
    {
      name: 'no-auth',
      testMatch: ['register.spec.ts', 'login.spec.ts'],
    },
    {
      name: 'authenticated',
      testMatch: 'protected.spec.ts',
      dependencies: ['setup'],
      use: {
        storageState: 'playwright/.auth/user.json',
      },
    },
  ],
})
