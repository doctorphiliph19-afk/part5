import { fireEvent, render, screen } from '@testing-library/react'
import BlogForm from './BlogForm'

test('calls createBlog with the right details when a new blog is created', () => {
  const createBlog = vi.fn()

  render(<BlogForm createBlog={createBlog} />)

  fireEvent.change(screen.getByLabelText('title'), { target: { value: 'New title' } })
  fireEvent.change(screen.getByLabelText('author'), { target: { value: 'New author' } })
  fireEvent.change(screen.getByLabelText('url'), { target: { value: 'https://new.com' } })

  fireEvent.click(screen.getByText('create'))

  expect(createBlog).toHaveBeenCalledWith({
    title: 'New title',
    author: 'New author',
    url: 'https://new.com',
  })
})
