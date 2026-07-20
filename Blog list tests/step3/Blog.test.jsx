import { fireEvent, render, screen } from '@testing-library/react'
import Blog from './Blog'

test('calls the like handler twice when the like button is clicked twice', () => {
  const blog = {
    title: 'Testing React components',
    author: 'Jane Doe',
    url: 'http://example.com',
    likes: 5,
    user: { name: 'John Tester', username: 'jtester' },
  }

  const handleLike = vi.fn()

  render(<Blog blog={blog} handleLike={handleLike} />)

  fireEvent.click(screen.getByText('view'))
  fireEvent.click(screen.getByText('like'))
  fireEvent.click(screen.getByText('like'))

  expect(handleLike).toHaveBeenCalledTimes(2)
})
