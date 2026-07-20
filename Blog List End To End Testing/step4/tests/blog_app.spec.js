const { test, expect } = require('@playwright/test')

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

    test('a blog can be liked', async ({ page }) => {
      await page.getByLabel(/title/i).fill('Playwright Blog')
      await page.getByLabel(/author/i).fill('Jane Tester')
      await page.getByLabel(/url/i).fill('http://playwright.dev')

      await page.getByRole('button', { name: /create/i }).click()
      await page.getByRole('button', { name: /like/i }).click()

      await expect(page.getByText(/1 likes/i)).toBeVisible()
    })
  })
})
