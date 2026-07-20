import React from 'react'
import { useParams } from 'react-router-dom'

const Blog = ({ blogs, updateLikes, removeBlog, user }) => {
  const { id } = useParams()
  const blog = blogs.find((b) => b.id === id)

  if (!blog) return <div>Blog not found</div>

  const handleLike = () => {
    if (!user) return
    updateLikes(blog.id)
  }

  const handleRemove = () => {
    if (window.confirm(`Remove ${blog.title}?`)) {
      removeBlog(blog.id)
    }
  }

  return (
    <div>
      <h2>
        {blog.title} by {blog.author}
      </h2>
      <div>{blog.url}</div>
      <div>
        likes {blog.likes}{' '}
        {user && <button onClick={handleLike}>like</button>}
      </div>
      <div>Added by {blog.user.name}</div>
      {user && user.username === blog.user.username && (
        <button onClick={handleRemove}>remove</button>
      )}
    </div>
  )
}

export default Blog
