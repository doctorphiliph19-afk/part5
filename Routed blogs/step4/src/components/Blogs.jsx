import { Link } from 'react-router-dom'

const Blogs = ({ blogs }) => {
  const list = Array.isArray(blogs) ? blogs : []

  return (
    <div>
      <h2>blogs</h2>
      <ul>
        {list.map((blog) => (
          <li key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>
              {blog.title} by {blog.author}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blogs
