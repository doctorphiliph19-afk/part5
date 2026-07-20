import { fireEvent, render, screen } from '@testing-library/react'
import Blog from './Blog'

test('shows url and likes when the view button is clicked', () => {
  const blog = {
    title: 'Testing React components',
    author: 'Jane Doe',
    url: 'http://example.com',
    likes: 5,
    user: { name: 'John Tester', username: 'jtester' },
  }

  render(<Blog blog={blog} />)

  fireEvent.click(screen.getByText('view'))

  expect(screen.getByText('http://example.com')).toBeDefined()
  expect(screen.getByText('likes 5')).toBeDefined()
})
