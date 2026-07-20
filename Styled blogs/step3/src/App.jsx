import { useState } from 'react'
import {
  Routes,
  Route,
  useNavigate,
  useParams,
  Link,
} from 'react-router-dom'

import Navbar from './components/Navbar'
import Notification from './components/Notification'
import LoginForm from './LoginForm'
import BlogForm from './BlogForm'
import Blog from './components/Blog'

const sampleBlogs = [
  {
    id: '1',
    title: 'First blog',
    author: 'Alice',
    url: 'https://example.com/1',
    likes: 2,
    user: { username: 'alice', name: 'Alice' },
  },
  {
    id: '2',
    title: 'Second blog',
    author: 'Bob',
    url: 'https://example.com/2',
    likes: 5,
    user: { username: 'bob', name: 'Bob' },
  },
  {
    id: '3',
    title: 'Third blog',
    author: 'Dj Casper',
    url: 'https://example.com/3',
    likes: 3,
    user: { username: 'djcasper', name: 'Dj Casper' },
  },
]

function App() {
  const [user, setUser] = useState({
    username: 'bob',
    name: 'Bob',
  })

  const [blogs, setBlogs] = useState(sampleBlogs)
  const [notification, setNotification] = useState(null)

  const navigate = useNavigate()

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }

  const handleLogin = (event) => {
    event.preventDefault()

    const username = event.target.username.value
    const password = event.target.password.value

    if (username === 'bob' && password === 'secret') {
      setUser({
        username: 'bob',
        name: 'Bob',
      })

      showNotification('Login successful')
      navigate('/')
    } else {
      showNotification('Invalid credentials', 'error')
    }
  }

  const handleLogout = () => {
    setUser(null)
    navigate('/login')
  }

  const handleCreate = (newBlog) => {
    const blog = {
      id: Date.now().toString(),
      title: newBlog.title,
      author: newBlog.author,
      url: newBlog.url,
      likes: 0,
      user: {
        username: user.username,
        name: user.name,
      },
    }

    setBlogs((prevBlogs) => [...prevBlogs, blog])

    showNotification(
      `A new blog "${blog.title}" by ${blog.author} added`
    )

    navigate('/')
  }

  const handleLike = (id) => {
    setBlogs((prevBlogs) =>
      prevBlogs.map((blog) =>
        blog.id === id
          ? { ...blog, likes: blog.likes + 1 }
          : blog
      )
    )
  }

  const handleRemove = (id) => {
    setBlogs((prevBlogs) =>
      prevBlogs.filter((blog) => blog.id !== id)
    )

    showNotification('Blog removed')
    navigate('/')
  }

  return (
    <div>
      <Navbar user={user} handleLogout={handleLogout} />

      <Notification
        message={notification?.message}
        type={notification?.type}
      />

      <Routes>
        <Route
          path="/"
          element={
            <div
              style={{
                maxWidth: 700,
                margin: '2rem auto',
                padding: '0 1rem',
              }}
            >
              <h1>Blogs</h1>

              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  style={{ padding: '0.5rem 0' }}
                >
                  <Link
                    to={`/blogs/${blog.id}`}
                    style={{
                      color: '#1976d2',
                      textDecoration: 'none',
                      fontWeight: 600,
                    }}
                  >
                    {blog.title} by {blog.author}
                  </Link>
                </div>
              ))}
            </div>
          }
        />

        <Route
          path="/login"
          element={<LoginForm handleLogin={handleLogin} />}
        />

        <Route
          path="/create"
          element={<BlogForm handleCreate={handleCreate} />}
        />

        <Route
          path="/blogs/:id"
          element={
            <BlogPage
              blogs={blogs}
              user={user}
              handleLike={handleLike}
              handleRemove={handleRemove}
            />
          }
        />
      </Routes>
    </div>
  )
}

function BlogPage({
  blogs,
  user,
  handleLike,
  handleRemove,
}) {
  const { id } = useParams()

  const blog = blogs.find((blog) => blog.id === id)

  if (!blog) {
    return <h2>Blog not found</h2>
  }

  return (
    <Blog
      blog={blog}
      user={user}
      handleLike={handleLike}
      handleRemove={handleRemove}
    />
  )
}

export default App