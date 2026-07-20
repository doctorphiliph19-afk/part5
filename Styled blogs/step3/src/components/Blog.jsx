import './Blog.css'

const Blog = ({ blog, user, handleLike, handleRemove }) => {
  if (!blog) return null

  return (
    <div className="blog-card">
      <h2>{blog.title}</h2>
      <p>by {blog.author}</p>
      <a href={blog.url}>{blog.url}</a>
      <p>Added by {blog.user.name}</p>

      <div className="blog-actions">
        <p style={{ margin: 0 }}>{blog.likes} likes</p>
        {user && (
          <>
            <button className="like-button" onClick={() => handleLike(blog.id)}>
              LIKE
            </button>
            {user.username === blog.user.username && (
              <button
                className="remove-button"
                onClick={() => handleRemove(blog.id)}
              >
                REMOVE
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Blog
