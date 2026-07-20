import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Blog from './Blog'

describe('Blog', () => {
  test('renders title and author but not url or likes by default', () => {
    const blog = {
      title: 'Testing React components',
      author: 'Jane Doe',
      url: 'http://example.com',
      likes: 5,
      user: { name: 'John Tester', username: 'jtester' },
    }

    render(<Blog blog={blog} user={blog.user} handleLike={() => {}} removeBlog={() => {}} />)

    const element = screen.getByText('Testing React components Jane Doe')
    expect(element).toBeInTheDocument()

    const urlElement = screen.queryByText('http://example.com')
    const likesElement = screen.queryByText('likes 5')

    expect(urlElement).not.toBeInTheDocument()
    expect(likesElement).not.toBeInTheDocument()
  })
})
