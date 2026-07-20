import './Form.css'

const BlogForm = ({ handleCreate }) => (
  <div className="form-container">
    <h2>create new</h2>
    <form onSubmit={handleCreate}>
      <div className="form-field">
        <label htmlFor="title">title</label>
        <input id="title" name="title" />
      </div>
      <div className="form-field">
        <label htmlFor="author">author</label>
        <input id="author" name="author" />
      </div>
      <div className="form-field">
        <label htmlFor="url">url</label>
        <input id="url" name="url" />
      </div>
      <button type="submit" className="form-button">CREATE</button>
    </form>
  </div>
)

export default BlogForm
