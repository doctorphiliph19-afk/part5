import { test, expect } from '@playwright/test'

test.describe('Blog app', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5179')
  })

  test('blogs are ordered by likes in descending order', async ({ page }) => {
    await page.getByLabel('username').fill('testuser')
    await page.getByLabel('password').fill('password123')
    await page.getByRole('button', { name: /login/i }).click()

    await page.getByRole('button', { name: /create new blog/i }).click()
    await page.getByLabel('title').fill('First Blog')
    await page.getByLabel('author').fill('First Author')
    await page.getByLabel('url').fill('https://first.example')
    await page.getByRole('button', { name: /^create$/i }).click()

    await page.getByRole('button', { name: /create new blog/i }).click()
    await page.getByLabel('title').fill('Second Blog')
    await page.getByLabel('author').fill('Second Author')
    await page.getByLabel('url').fill('https://second.example')
    await page.getByRole('button', { name: /^create$/i }).click()

    const secondBlog = page.locator('.blog').filter({ hasText: 'Second Blog' })
    await secondBlog.getByRole('button', { name: /view/i }).click()
    await secondBlog.getByRole('button', { name: /like/i }).click()

    const blogTitles = await page.locator('.blog').allTextContents()
    expect(blogTitles[0]).toContain('Second Blog')
    expect(blogTitles[1]).toContain('First Blog')
  })
})
