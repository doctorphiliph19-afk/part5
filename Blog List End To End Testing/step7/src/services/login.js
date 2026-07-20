const login = async credentials => {
  const { username, password } = credentials
  if (username === 'testuser' && password === 'password123') {
    return {
      token: 'dummy-token',
      username: 'testuser',
      name: 'Test User',
    }
  }

  throw new Error('wrong username or password')
}

export default { login }
