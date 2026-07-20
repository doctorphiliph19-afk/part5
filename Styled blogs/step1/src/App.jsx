import { useState } from 'react'
import LoginForm from './LoginForm'
import BlogForm from './BlogForm'
import './Form.css'

const initialBlogs = [
  { id: '1', title: 'First blog', author: 'Author A', url: 'https://example.com/first', likes: 2, user: { username: 'testuser', name: 'Test User' } },
  { id: '2', title: 'Second blog', author: 'Author B', url: 'https://example.com/second', likes: 1, user: { username: 'another', name: 'Another User' } },
]

const Notification = ({ message, type }) => {
  if (!message) return null
  const style = {
    padding: '0.5rem 1rem',
    margin: '1rem auto',
    maxWidth: '600px',
    borderRadius: '4px',
    color: type === 'error' ? '#721c24' : '#155724',
    backgroundColor: type === 'error' ? '#f8d7da' : '#d4edda',
    border: `1px solid ${type === 'error' ? '#f5c6cb' : '#c3e6cb'}`,
  }
  return <div style={style}>{message}</div>
}

const App = () => {
  const [user, setUser] = useState(null)
  const [blogs, setBlogs] = useState(initialBlogs)
  const [notification, setNotification] = useState(null)

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }

  const handleLogin = (event) => {
    event.preventDefault()
    const form = event.target
    const username = form.username?.value || 'testuser'
    setUser({ username, name: 'Test User' })
    showNotification(`${username} logged in`, 'success')
  }

  const handleLogout = () => {
    setUser(null)
    showNotification('Logged out', 'success')
  }

  const createBlog = (event) => {
    event.preventDefault()
    const form = event.target
    const title = form.title?.value || ''
    const author = form.author?.value || ''
    const url = form.url?.value || ''
    const newBlog = { id: `${Math.random().toString(36).slice(2,9)}`, title, author, url, likes: 0, user: { username: user?.username || 'testuser', name: user?.name || 'Test User' } }
    setBlogs((prev) => [...prev, newBlog])
    showNotification(`Blog '${title}' created`, 'success')
    form.reset()
  }

  const updateLikes = (id) => {
    setBlogs((prev) => prev.map((b) => (b.id === id ? { ...b, likes: b.likes + 1 } : b)))
  }

  const removeBlog = (id) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id))
    showNotification('Blog removed', 'success')
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h1 style={{ textAlign: 'center' }}>Styled blogs — Step 1</h1>

      {notification && <Notification message={notification.message} type={notification.type} />}

      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', alignItems: 'flex-start' }}>
        <div style={{ minWidth: 360 }}>
          {!user ? (
            <LoginForm handleLogin={handleLogin} />
          ) : (
            <div style={{ maxWidth: 400, margin: '0 auto' }}>
              <p>{user.username} logged in <button onClick={handleLogout}>logout</button></p>
              <BlogForm handleCreate={createBlog} />
            </div>
          )}
        </div>

        <div style={{ maxWidth: 480 }}>
          <h2>blogs</h2>
          <ul>
            {blogs.map((blog) => (
              <li key={blog.id} style={{ marginBottom: '0.5rem' }}>
                <strong>{blog.title}</strong> by {blog.author} — likes {blog.likes}{' '}
                <button onClick={() => updateLikes(blog.id)}>like</button>{' '}
                {user && user.username === blog.user.username && (
                  <button onClick={() => removeBlog(blog.id)}>remove</button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
