const Blogs = () => {
  const blogs = [
    { id: '1', title: 'First blog', author: 'Author A' },
    { id: '2', title: 'Second blog', author: 'Author B' },
  ]

  return (
    <div>
      {blogs.map((blog) => (
        <div key={blog.id}>
          {blog.title} by {blog.author}
        </div>
      ))}
    </div>
  )
}

export default Blogs
