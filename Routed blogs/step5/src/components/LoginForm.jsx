import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LoginForm = ({ setUser }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = (event) => {
    event.preventDefault()

    if (username === 'testuser' && password === 'password123') {
      setUser({ name: 'Test User', username })
      setUsername('')
      setPassword('')
      setError('')
      navigate('/')
      return
    }

    setError('invalid username or password')
  }

  return (
    <form onSubmit={handleLogin}>
      <div>
        <label htmlFor="username">username</label>
        <input
          id="username"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
      </div>
      <div>
        <label htmlFor="password">password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
        />
      </div>
      <button type="submit">login</button>
      {error && <div role="alert">{error}</div>}
    </form>
  )
}

export default LoginForm
