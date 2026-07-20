import { useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Blogs from './components/Blogs'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'

const initialBlogs = [
  {
    id: '1',
    title: 'First blog',
    author: 'Author A',
    url: 'https://example.com/first',
    likes: 2,
    user: { username: 'testuser', name: 'Test User' },
  },
  {
    id: '2',
    title: 'Second blog',
    author: 'Author B',
    url: 'https://example.com/second',
    likes: 1,
    user: { username: 'another', name: 'Another User' },
  },
]

const App = ({ initialUser = null, initialBlogData = initialBlogs }) => {
  const [user, setUser] = useState(initialUser)
  const [blogs, setBlogs] = useState(initialBlogData)
  const navigate = useNavigate()

  const handleLogout = () => {
    setUser(null)
    navigate('/')
  }

  const updateLikes = (id) => {
    setBlogs((prevBlogs) =>
      prevBlogs.map((blog) =>
        blog.id === id ? { ...blog, likes: blog.likes + 1 } : blog
      )
    )
  }

  const removeBlog = (id) => {
    setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog.id !== id))
    navigate('/')
  }

  const createBlog = (blogData) => {
    const newBlog = {
      ...blogData,
      id: `${Math.random().toString(36).substring(2, 9)}`,
      likes: 0,
      user: { username: user?.username || 'testuser', name: user?.name || 'Test User' },
    }
    setBlogs((prevBlogs) => [...prevBlogs, newBlog])
    navigate('/')
  }

  return (
    <div>
      <nav>
        <Link to="/">blogs</Link>{' '}
        {user && <Link to="/create">new blog</Link>}{' '}
        {user ? (
          <button onClick={handleLogout}>logout</button>
        ) : (
          <Link to="/login">login</Link>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Blogs blogs={blogs} />} />
        <Route path="/login" element={<LoginForm setUser={setUser} />} />
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blogs={blogs}
              updateLikes={updateLikes}
              removeBlog={removeBlog}
              user={user}
            />
          }
        />
        <Route path="/create" element={<BlogForm createBlog={createBlog} user={user} />} />
      </Routes>
    </div>
  )
}

export default App
