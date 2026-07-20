import http from 'http'

const hostname = '127.0.0.1'
const port = 3003

let blogs = [
  {
    id: '1',
    title: "Things I Don't Know as of 2018",
    author: 'Dan Abramov',
    url: 'https://overreacted.io/things-i-dont-know-as-of-2018/',
    likes: 10,
    user: {
      id: 'u1',
      username: 'mluukkai',
      name: 'Matti Luukkainen',
    },
  },
  {
    id: '2',
    title: 'Microservices and the First Law of Distributed Objects',
    author: 'Martin Fowler',
    url: 'https://martinfowler.com/articles/microservices.html',
    likes: 8,
    user: {
      id: 'u1',
      username: 'mluukkai',
      name: 'Matti Luukkainen',
    },
  },
]

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json')

  if (req.method === 'GET' && req.url === '/api/blogs') {
    res.statusCode = 200
    res.end(JSON.stringify(blogs))
    return
  }

  if (req.method === 'POST' && req.url === '/api/login') {
    let body = ''
    req.on('data', chunk => {
      body += chunk
    })
    req.on('end', () => {
      try {
        const credentials = JSON.parse(body)
        if (credentials.username === 'mluukkai' && credentials.password === 'salainen') {
          res.statusCode = 200
          res.end(JSON.stringify({
            token: 'dummy-token',
            username: 'mluukkai',
            name: 'Matti Luukkainen',
          }))
        } else {
          res.statusCode = 401
          res.end(JSON.stringify({ error: 'invalid credentials' }))
        }
      } catch {
        res.statusCode = 400
        res.end(JSON.stringify({ error: 'invalid json' }))
      }
    })
    return
  }

  if (req.method === 'PUT') {
    const match = req.url.match(/^\/api\/blogs\/(.+)$/)
    if (match) {
      const id = match[1]
      let body = ''
      req.on('data', chunk => {
        body += chunk
      })
      req.on('end', () => {
        try {
          const updatedBlog = JSON.parse(body)
          blogs = blogs.map(blog => {
            if (blog.id === id) {
              return {
                ...blog,
                ...updatedBlog,
                id,
                user: blog.user,
              }
            }
            return blog
          })
          const blogToReturn = blogs.find(blog => blog.id === id)
          res.statusCode = 200
          res.end(JSON.stringify(blogToReturn))
        } catch {
          res.statusCode = 400
          res.end(JSON.stringify({ error: 'invalid json' }))
        }
      })
      return
    }
  }

  if (req.method === 'DELETE') {
    const match = req.url.match(/^\/api\/blogs\/(.+)$/)
    if (match) {
      const id = match[1]
      blogs = blogs.filter(blog => blog.id !== id)
      res.statusCode = 204
      res.end()
      return
    }
  }

  res.statusCode = 404
  res.end(JSON.stringify({ error: 'not found' }))
})

server.listen(port, hostname, () => {
  console.log(`Backend listening on http://${hostname}:${port}`)
})
