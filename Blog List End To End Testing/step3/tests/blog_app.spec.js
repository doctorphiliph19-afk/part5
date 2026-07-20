import { test, expect } from '@playwright/test'

test.describe('Blog app', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173')
  })

  test.describe('When logged in', () => {
    test.beforeEach(async ({ page }) => {
      await page.getByRole('textbox', { name: /username/i }).fill('testuser')
      await page.getByRole('textbox', { name: /password/i }).fill('password123')
      await page.getByRole('button', { name: /login/i }).click()
    })

    test('a new blog can be created', async ({ page }) => {
      await page.getByRole('button', { name: /new blog/i }).click()

      await page.getByLabel(/title/i).fill('Playwright Blog')
      await page.getByLabel(/author/i).fill('Jane Tester')
      await page.getByLabel(/url/i).fill('http://playwright.dev')

      await page.getByRole('button', { name: /create/i }).click()

      await expect(page.getByText('Playwright Blog Jane Tester')).toBeVisible()
    })
  })
})
