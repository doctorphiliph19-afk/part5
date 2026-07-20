import { test, expect } from '@playwright/test'

test.describe('Blog app', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')

    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Test User',
        username: 'testuser',
        password: 'password123'
      }
    })

    await page.goto('http://localhost:4173/login')
  })

  const login = async (page) => {
    await page.locator('#username').fill('testuser')
    await page.locator('#password').fill('password123')
    await page.getByRole('button', { name: /login/i }).click()
  }

  const createBlog = async (page, title, author, url) => {
    await page.getByRole('link', { name: /new blog/i }).click()

    await page.locator('#title').fill(title)
    await page.locator('#author').fill(author)
    await page.locator('#url').fill(url)

    await page.getByRole('button', { name: /create/i }).click()
  }

  test('login succeeds with correct credentials', async ({ page }) => {
    await login(page)

    await expect(
      page.getByText(/testuser logged in/i)
    ).toBeVisible()
  })

  test('login fails with wrong credentials', async ({ page }) => {
    await page.locator('#username').fill('testuser')
    await page.locator('#password').fill('wrongpassword')

    await page.getByRole('button', { name: /login/i }).click()

    await expect(
      page.getByText(/invalid username or password/i)
    ).toBeVisible()
  })

  test.describe('When logged in', () => {
    test.beforeEach(async ({ page }) => {
      await login(page)
    })

    test('a blog can be created', async ({ page }) => {
      await createBlog(
        page,
        'Playwright Blog',
        'Jane Tester',
        'http://playwright.dev'
      )

      await expect(
        page.getByText(/Playwright Blog/i)
      ).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(
        page,
        'Playwright Blog',
        'Jane Tester',
        'http://playwright.dev'
      )

      // Open the blog details page
      await page.getByRole('link', { name: /Playwright Blog/i }).click()

      await page.getByRole('button', { name: /like/i }).click()

      await expect(
        page.getByText(/likes 1/i)
      ).toBeVisible()
    })

    test('a blog can be removed', async ({ page }) => {
      page.on('dialog', dialog => dialog.accept())

      await createBlog(
        page,
        'Playwright Blog',
        'Jane Tester',
        'http://playwright.dev'
      )

      // Open the blog details page
      await page.getByRole('link', { name: /Playwright Blog/i }).click()

      await page.getByRole('button', { name: /remove/i }).click()

     await page.waitForURL('**/')

await expect(
  page.getByRole('link', {
    name: /Playwright Blog by Jane Tester/i
  })
).toHaveCount(0)
    })
  })
})