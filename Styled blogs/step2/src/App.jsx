import { useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Notification from './components/Notification'
import LoginForm from './LoginForm'
import BlogForm from './BlogForm'
import './Form.css'

const initialBlogs = [
  { id: '1', title: 'First blog', author: 'Author A', url: 'https://example.com/first', likes: 2, user: { username: 'testuser', name: 'Test User' } },
  { id: '2', title: 'Second blog', author: 'Author B', url: 'https://example.com/second', likes: 1, user: { username: 'another', name: 'Another User' } },
]

const App = () => {
  const [user, setUser] = useState(null)
  const [blogs, setBlogs] = useState(initialBlogs)
  const [notification, setNotification] = useState(null)
  const navigate = useNavigate()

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
    navigate('/')
  }

  const handleLogout = () => {
    setUser(null)
    showNotification('Logged out', 'success')
    navigate('/')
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
    navigate('/')
  }

  const updateLikes = (id) => {
    setBlogs((prev) => prev.map((b) => (b.id === id ? { ...b, likes: b.likes + 1 } : b)))
  }

  const removeBlog = (id) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id))
    showNotification('Blog removed', 'success')
    navigate('/')
  }

  return (
    <div>
      <Navbar user={user} handleLogout={handleLogout} />
      {notification && <Notification message={notification.message} type={notification.type} />}

      <Routes>
        <Route path="/" element={<div style={{ padding: '1rem' }}>
          <h2 style={{ textAlign: 'center' }}>blogs</h2>
          <ul style={{ maxWidth: 600, margin: '0 auto' }}>
            {blogs.map((blog) => (
              <li key={blog.id} style={{ marginBottom: '0.5rem' }}>
                <Link to={`/blogs/${blog.id}`}><strong>{blog.title}</strong> by {blog.author}</Link>
                {' '}— likes {blog.likes} <button onClick={() => updateLikes(blog.id)}>like</button>
                {user && user.username === blog.user.username && (<button onClick={() => removeBlog(blog.id)}>remove</button>)}
              </li>
            ))}
          </ul>
        </div>} />

        <Route path="/login" element={<LoginForm handleLogin={handleLogin} />} />
        <Route path="/create" element={<BlogForm handleCreate={createBlog} />} />
        <Route path="/blogs/:id" element={<div style={{ padding: '1rem' }}>Blog detail (demo)</div>} />
      </Routes>
    </div>
  )
}

export default App
