import React from 'react'
import ReactDOM from 'react-dom/client'
import Blog from '../Blog'

const blog = {
  title: 'Testing React components',
  author: 'Jane Doe',
  url: 'http://example.com',
  likes: 5,
  user: { name: 'John Tester', username: 'jtester' },
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Blog blog={blog} handleLike={() => {}} />
  </React.StrictMode>,
)
