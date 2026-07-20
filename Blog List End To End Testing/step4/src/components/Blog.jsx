const Blog = ({ blog, likeBlog }) => (
  <div>
    <div>
      {blog.title} {blog.author}
    </div>
    <div>
      <span>{blog.likes} likes</span>
      <button onClick={() => likeBlog(blog)}>like</button>
    </div>
  </div>
)

export default Blog
