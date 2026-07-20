import { test, expect } from '@playwright/test'

test.describe('Blog app', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5178')
  })

  test.describe('When logged in', () => {
    test.beforeEach(async ({ page }) => {
      await page.getByRole('textbox', { name: /username/i }).fill('testuser')
      await page.getByRole('textbox', { name: /password/i }).fill('password123')
      await page.getByRole('button', { name: /login/i }).click()
    })

    test('only the creator sees the delete button', async ({ page }) => {
      await page.getByRole('button', { name: /create new blog/i }).click()
      await page.getByLabel(/title/i).fill('Playwright Blog')
      await page.getByLabel(/author/i).fill('Full Stack Open')
      await page.getByLabel(/url/i).fill('https://fullstackopen.com')
      await page.getByRole('button', { name: /create/i }).click()

      await page.getByRole('button', { name: /view/i }).click()
      await expect(page.getByRole('button', { name: /remove/i })).toBeVisible()

      await page.getByRole('button', { name: /logout/i }).click()
      await page.getByRole('textbox', { name: /username/i }).fill('anotheruser')
      await page.getByRole('textbox', { name: /password/i }).fill('password123')
      await page.getByRole('button', { name: /login/i }).click()

      await expect(page.getByRole('button', { name: /view/i })).toBeVisible()
      await page.getByRole('button', { name: /view/i }).click()
      await expect(page.getByRole('button', { name: /remove/i })).toHaveCount(0)
    })
  })
})
