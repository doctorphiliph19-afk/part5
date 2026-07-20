import http from 'http'
import { randomUUID } from 'crypto'

const hostname = '127.0.0.1'
const port = 3003

let users = [
  {
    id: '1',
    username: 'testuser',
    name: 'Test User',
    password: 'password123',
    token: randomUUID(),
  },
]

let blogs = []

const sendJson = (res, status, body) => {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  res.end(JSON.stringify(body))
}

const parseBody = async (req) => new Promise((resolve, reject) => {
  let body = ''
  req.on('data', chunk => {
    body += chunk
  })
  req.on('end', () => {
    try {
      resolve(body ? JSON.parse(body) : {})
    } catch (error) {
      reject(error)
    }
  })
})

const getToken = (req) => {
  const auth = req.headers.authorization
  if (!auth || !auth.toLowerCase().startsWith('bearer ')) {
    return null
  }
  return auth.substring(7)
}

const getUserFromToken = (token) => users.find((user) => user.token === token)

const resetData = () => {
  users = [
    {
      id: '1',
      username: 'testuser',
      name: 'Test User',
      password: 'password123',
      token: randomUUID(),
    },
  ]
  blogs = []
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    res.end()
    return
  }

  if (req.method === 'GET' && req.url === '/api/blogs') {
    sendJson(res, 200, blogs)
    return
  }

  if (req.method === 'POST' && req.url === '/api/blogs') {
    try {
      const body = await parseBody(req)
      const token = getToken(req)
      const user = getUserFromToken(token)

      if (!user) {
        sendJson(res, 401, { error: 'token missing or invalid' })
        return
      }

      const blog = {
        id: randomUUID(),
        title: body.title,
        author: body.author,
        url: body.url,
        likes: body.likes ?? 0,
        user: {
          username: user.username,
          name: user.name,
          id: user.id,
        },
      }
      blogs = [...blogs, blog]
      sendJson(res, 201, blog)
    } catch (error) {
      sendJson(res, 400, { error: 'invalid json' })
    }
    return
  }

  if (req.method === 'PUT' && req.url?.startsWith('/api/blogs/')) {
    try {
      const body = await parseBody(req)
      const id = req.url.split('/').pop()
      const existing = blogs.find((blog) => blog.id === id)
      if (!existing) {
        sendJson(res, 404, { error: 'blog not found' })
        return
      }
      const updatedBlog = { ...existing, ...body }
      blogs = blogs.map((blog) => (blog.id === id ? updatedBlog : blog))
      sendJson(res, 200, updatedBlog)
    } catch (error) {
      sendJson(res, 400, { error: 'invalid json' })
    }
    return
  }

  if (req.method === 'POST' && req.url === '/api/login') {
    try {
      const body = await parseBody(req)
      const user = users.find(
        (u) => u.username === body.username && u.password === body.password,
      )

      if (!user) {
        sendJson(res, 401, { error: 'invalid username or password' })
        return
      }

      sendJson(res, 200, {
        token: user.token,
        username: user.username,
        name: user.name,
      })
    } catch (error) {
      sendJson(res, 400, { error: 'invalid json' })
    }
    return
  }

  if (req.method === 'POST' && req.url === '/api/testing/reset') {
    resetData()
    res.statusCode = 204
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.end()
    return
  }

  if (req.method === 'POST' && req.url === '/api/users') {
    try {
      const body = await parseBody(req)
      if (!body.username || !body.password || !body.name) {
        sendJson(res, 400, { error: 'missing fields' })
        return
      }

      if (users.some((u) => u.username === body.username)) {
        sendJson(res, 400, { error: 'username must be unique' })
        return
      }

      const newUser = {
        id: randomUUID(),
        username: body.username,
        name: body.name,
        password: body.password,
        token: randomUUID(),
      }
      users = [...users, newUser]
      sendJson(res, 201, newUser)
    } catch (error) {
      sendJson(res, 400, { error: 'invalid json' })
    }
    return
  }

  sendJson(res, 404, { error: 'unknown endpoint' })
})

server.listen(port, hostname, () => {
  console.log(`Backend listening on http://${hostname}:${port}`)
})
