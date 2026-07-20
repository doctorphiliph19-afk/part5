import { useParams, useNavigate } from 'react-router-dom'

const Blog = ({ blogs, updateLikes, removeBlog, user }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const blog = blogs.find((b) => b.id === id)

  if (!blog) return <div>Blog not found</div>

  const handleLike = () => {
    if (!user) {
      alert('You must be logged in to like blogs.')
      return
    }
    updateLikes(blog.id)
  }

  const handleRemove = () => {
    if (window.confirm(`Remove ${blog.title}?`)) {
      removeBlog(blog.id)
      navigate('/')
    }
  }

  return (
    <div>
      <h2>
        {blog.title} by {blog.author}
      </h2>
      <div>
        <a href={blog.url} target="_blank" rel="noreferrer">
          {blog.url}
        </a>
      </div>
      <div>
        likes {blog.likes}{' '}
        <button onClick={handleLike}>like</button>
      </div>
      <div>Added by {blog.user.name}</div>
      {user && user.username === blog.user.username && (
        <button onClick={handleRemove}>remove</button>
      )}
    </div>
  )
}

export default Blog
