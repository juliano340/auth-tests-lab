import { test as setup, expect } from '@playwright/test'

const authFile = 'playwright/.auth/user.json'

setup('authenticate', async ({ browser, request }) => {
  const email = 'e2e@test.com'
  const password = 'E2ePass123!'
  const name = 'E2E User'

  let res = await request.post('http://localhost:3001/api/auth/register', {
    data: { email, password, name },
  })

  if (res.status() === 409) {
    res = await request.post('http://localhost:3001/api/auth/login', {
      data: { email, password },
    })
  }

  expect(res.ok()).toBeTruthy()
  const body = await res.json()

  // use browser to set localStorage and save storage state
  const ctx = await browser.newContext()
  const page = await ctx.newPage()
  await page.goto('http://localhost:5173/login')
  await page.evaluate((t: string) => localStorage.setItem('token', t), body.token)
  await ctx.storageState({ path: authFile })
  await ctx.close()
})
