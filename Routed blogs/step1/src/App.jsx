import { useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Blogs from './components/Blogs'
import LoginForm from './components/LoginForm'

const App = () => {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  const handleLogout = () => {
    setUser(null)
    navigate('/')
  }

  return (
    <div>
      <nav>
        <Link to="/">blogs</Link>{' '}
        {user ? (
          <button onClick={handleLogout}>logout</button>
        ) : (
          <Link to="/login">login</Link>
        )}
      </nav>

      <h2>blogs</h2>

      <Routes>
        <Route path="/" element={<Blogs />} />
        <Route path="/login" element={<LoginForm setUser={setUser} />} />
      </Routes>
    </div>
  )
}

export default App
