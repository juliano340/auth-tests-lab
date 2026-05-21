import { test, expect } from '@playwright/test'

test('login with valid credentials and redirect to dashboard', async ({
  page,
  request,
}) => {
  const email = `e2e-login-${Date.now()}@test.com`
  const password = 'E2ePassLogin!'

  // create user via API first
  const createRes = await request.post('http://localhost:3001/api/auth/register', {
    data: { email, password, name: 'E2E Login' },
  })
  expect(createRes.ok()).toBeTruthy()

  await page.goto('/login')
  await page.waitForLoadState('networkidle')

  await page.fill('#login-email', email)
  await page.fill('#login-password', password)
  await page.click('button[type="submit"]')

  await page.waitForURL('/dashboard', { timeout: 10000 })
  await expect(page.locator('text=E2E Login')).toBeVisible()
})
