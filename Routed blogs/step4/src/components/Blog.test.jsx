import React from 'react'
import '@testing-library/jest-dom'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { vi } from 'vitest'
import Blog from './Blog'

describe('Blog view access', () => {
  const blog = {
    id: '1',
    title: 'First blog',
    author: 'Author A',
    url: 'https://example.com/first',
    likes: 2,
    user: { username: 'testuser', name: 'Test User' },
  }

  const defaultProps = {
    blogs: [blog],
    updateLikes: vi.fn(),
    removeBlog: vi.fn(),
  }

  const renderBlog = (user) => {
    return render(
      <MemoryRouter initialEntries={[`/blogs/${blog.id}`]}>
        <Routes>
          <Route path="/blogs/:id" element={<Blog {...defaultProps} user={user} />} />
        </Routes>
      </MemoryRouter>
    )
  }

  test('unauthenticated users see info and likes but no buttons', () => {
    renderBlog(null)

    expect(screen.getByText('First blog by Author A')).toBeInTheDocument()
    expect(screen.getByText('https://example.com/first')).toBeInTheDocument()
    expect(screen.getByText('likes 2')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /like/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /remove/i })).not.toBeInTheDocument()
  })

  test('authenticated non-creator sees only like button', () => {
    renderBlog({ username: 'otheruser', name: 'Other User' })

    expect(screen.getByRole('button', { name: /like/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /remove/i })).not.toBeInTheDocument()
  })

  test('creator sees like and remove buttons', () => {
    renderBlog(blog.user)

    expect(screen.getByRole('button', { name: /like/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /remove/i })).toBeInTheDocument()
  })
})
