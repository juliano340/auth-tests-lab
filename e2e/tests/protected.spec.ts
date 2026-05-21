import { test, expect } from '@playwright/test'

test('redirect to /login when not authenticated', async ({ browser }) => {
  const ctx = await browser.newContext({ storageState: undefined as any })
  const page = await ctx.newPage()

  await page.goto('/dashboard')
  await page.waitForURL('/login', { timeout: 15000 })

  await ctx.close()
})

test('show dashboard when authenticated', async ({ page }) => {
  await page.goto('/dashboard')
  await page.waitForLoadState('networkidle', { timeout: 15000 })

  await expect(page.locator('h1')).toBeVisible({ timeout: 10000 })
  await expect(page.locator('h1')).toHaveText('Dashboard')
})
