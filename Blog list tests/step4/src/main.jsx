import React from 'react'
import ReactDOM from 'react-dom/client'
import BlogForm from '../BlogForm'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BlogForm createBlog={() => {}} />
  </React.StrictMode>,
)
