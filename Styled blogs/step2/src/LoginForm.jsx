import './Form.css'

const LoginForm = ({ handleLogin }) => (
  <div className="form-container">
    <h2>Log in to application</h2>
    <form onSubmit={handleLogin}>
      <div className="form-field">
        <label htmlFor="username">username</label>
        <input id="username" name="username" />
      </div>
      <div className="form-field">
        <label htmlFor="password">password</label>
        <input id="password" type="password" name="password" />
      </div>
      <button type="submit" className="form-button">LOGIN</button>
    </form>
  </div>
)

export default LoginForm
