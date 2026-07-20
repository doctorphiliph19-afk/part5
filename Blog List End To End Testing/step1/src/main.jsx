import React from 'react'
import ReactDOM from 'react-dom/client'

const App = () => (
  <div>
    <h2>Log in to application</h2>
    <form>
      <div>
        <label htmlFor="username">Username</label>
        <input id="username" />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input id="password" type="password" />
      </div>
      <button type="submit">login</button>
    </form>
  </div>
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
