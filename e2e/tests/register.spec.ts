import { test, expect } from '@playwright/test'

test('register a new user and redirect to dashboard', async ({ page }) => {
  const email = `e2e-register-${Date.now()}@test.com`

  await page.goto('/register')
  await page.waitForLoadState('networkidle')

  await page.fill('#reg-name', 'E2E Register')
  await page.fill('#reg-email', email)
  await page.fill('#reg-password', 'E2ePass456!')
  await page.click('button[type="submit"]')

  await page.waitForURL('/dashboard', { timeout: 10000 })
  await expect(page.locator('text=E2E Register')).toBeVisible()
})
