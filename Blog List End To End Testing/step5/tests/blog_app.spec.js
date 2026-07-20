const { test, expect, describe } = require('@playwright/test')

describe('Blog app', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173')
  })

  test('login succeeds with correct credentials', async ({ page }) => {
    await page.getByRole('textbox', { name: /username/i }).fill('testuser')
    await page.getByRole('textbox', { name: /password/i }).fill('password123')
    await page.getByRole('button', { name: /login/i }).click()

    await expect(page.getByText(/testuser logged in/)).toBeVisible()
  })

  test('login fails with wrong credentials', async ({ page }) => {
    await page.getByRole('textbox', { name: /username/i }).fill('wronguser')
    await page.getByRole('textbox', { name: /password/i }).fill('wrongpass')
    await page.getByRole('button', { name: /login/i }).click()

    await expect(page.getByText(/invalid username or password/i)).toBeVisible()
    await expect(page.getByText(/wronguser logged in/)).toHaveCount(0)
  })

  describe('When logged in', () => {
    test.beforeEach(async ({ page }) => {
      await page.getByRole('textbox', { name: /username/i }).fill('testuser')
      await page.getByRole('textbox', { name: /password/i }).fill('password123')
      await page.getByRole('button', { name: /login/i }).click()
    })

    test('a new blog can be created', async ({ page }) => {
      await page.getByRole('link', { name: /new blog/i }).click()
      await page.getByRole('textbox', { name: /title/i }).fill('Playwright Blog')
      await page.getByRole('textbox', { name: /author/i }).fill('Jane Tester')
      await page.getByRole('textbox', { name: /url/i }).fill('http://playwright.dev')
      await page.getByRole('button', { name: /create/i }).click()

      await expect(page.getByText(/Playwright Blog Jane Tester/)).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await page.getByRole('link', { name: /Playwright Blog/i }).click()
      const likeButton = page.getByRole('button', { name: /like/i })
      await likeButton.click()
      await expect(page.getByText(/likes 1/)).toBeVisible()
    })

    test('a blog can be deleted by its creator', async ({ page }) => {
      await page.getByRole('link', { name: /Playwright Blog/i }).click()
      page.on('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: /remove/i }).click()
      await expect(page.getByText(/Playwright Blog Jane Tester/)).toHaveCount(0)
    })
  })
})
