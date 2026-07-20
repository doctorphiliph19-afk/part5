import http from 'http'

const hostname = '127.0.0.1'
const port = 3003

const blogs = [
  {
    id: '1',
    title: 'React patterns',
    author: 'Michael Chan',
    url: 'https://reactpatterns.com/',
    likes: 7,
  },
  {
    id: '2',
    title: 'Go To Statement Considered Harmful',
    author: 'Edsger W. Dijkstra',
    url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html',
    likes: 5,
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

  res.statusCode = 404
  res.end(JSON.stringify({ error: 'not found' }))
})

server.listen(port, hostname, () => {
  console.log(`Backend listening on http://${hostname}:${port}`)
})
