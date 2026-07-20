import { render, screen } from '@testing-library/react'
import Blog from './Blog'

test('renders title and author but not url or likes by default', () => {
  const blog = {
    title: 'Testing React components',
    author: 'Jane Doe',
    url: 'http://example.com',
    likes: 5,
    user: { name: 'John Tester', username: 'jtester' },
  }

  render(<Blog blog={blog} user={blog.user} removeBlog={() => {}} />)

  const element = screen.getByText('Testing React components Jane Doe')
  expect(element).toBeDefined()

  const urlElement = screen.queryByText('http://example.com')
  const likesElement = screen.queryByText('likes 5')

  expect(urlElement).toBeNull()
  expect(likesElement).toBeNull()
})
