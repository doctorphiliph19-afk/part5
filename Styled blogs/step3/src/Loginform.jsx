import { useState } from 'react'
import './Form.css'

const BlogForm = ({ handleCreate }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()

    handleCreate({
      title,
      author,
      url,
    })

    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <div className="form-container">
      <h2>Create New Blog</h2>

      <form onSubmit={onSubmit}>
        <div className="form-field">
          <label>Title</label>
          <input
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label>Author</label>
          <input
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label>URL</label>
          <input
            value={url}
            onChange={({ target }) => setUrl(target.value)}
            required
          />
        </div>

        <button className="form-button" type="submit">
          CREATE
        </button>
      </form>
    </div>
  )
}

export default BlogForm