import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    blogService.getAll().then(blogs => setBlogs(Array.isArray(blogs) ? blogs : []))
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogAppUser')
    if (loggedUserJSON) {
      const currentUser = JSON.parse(loggedUserJSON)
      setUser(currentUser)
      blogService.setToken(currentUser.token)
    }
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const currentUser = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(currentUser))
      blogService.setToken(currentUser.token)
      setUser(currentUser)
      setUsername('')
      setPassword('')
    } catch {
      window.alert('wrong username or password')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogAppUser')
    blogService.setToken(null)
    setUser(null)
  }

  const addBlog = async (blogObject) => {
    const returnedBlog = await blogService.create(blogObject)
    setBlogs(currentBlogs => [...(Array.isArray(currentBlogs) ? currentBlogs : []), returnedBlog])
  }

  const likeBlog = async (blogToLike) => {
    const updatedBlog = { ...blogToLike, likes: blogToLike.likes + 1 }
    const returnedBlog = await blogService.update(blogToLike.id, updatedBlog)
    setBlogs(currentBlogs =>
      (Array.isArray(currentBlogs) ? currentBlogs : []).map(blog =>
        blog.id === blogToLike.id ? returnedBlog : blog
      )
    )
  }

  const deleteBlog = async (blogToDelete) => {
    if (window.confirm(`Remove blog ${blogToDelete.title} by ${blogToDelete.author}?`)) {
      await blogService.remove(blogToDelete.id)
      setBlogs(currentBlogs =>
        (Array.isArray(currentBlogs) ? currentBlogs : []).filter(blog => blog.id !== blogToDelete.id)
      )
    }
  }

  const loginForm = () => (
    <div>
      <h2>log in to application</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="username">username</label>
          <input id="username" value={username} onChange={({ target }) => setUsername(target.value)} />
        </div>
        <div>
          <label htmlFor="password">password</label>
          <input id="password" type="password" value={password} onChange={({ target }) => setPassword(target.value)} />
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  )

  const blogList = () => (
    <div>
      <h2>blogs</h2>
      <p>
        {user.name} logged in <button onClick={handleLogout}>logout</button>
      </p>
      <BlogForm createBlog={addBlog} />
      {(Array.isArray(blogs) ? blogs : []).map(blog => (
        <Blog key={blog.id} blog={blog} likeBlog={likeBlog} deleteBlog={deleteBlog} />
      ))}
    </div>
  )

  return user === null ? loginForm() : blogList()
}

export default App
