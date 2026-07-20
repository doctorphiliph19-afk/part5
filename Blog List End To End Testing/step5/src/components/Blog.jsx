const Blog = ({ blog, likeBlog, deleteBlog }) => (
  <div>
    <div>
      {blog.title} {blog.author}
    </div>
    <div>
      <span>{blog.likes} likes</span>
      <button onClick={() => likeBlog(blog)}>like</button>
      <button onClick={() => deleteBlog(blog)}>remove</button>
    </div>
  </div>
)

export default Blog
