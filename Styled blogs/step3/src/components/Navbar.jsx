import './Navbar.css'
import { Link } from 'react-router-dom'

const Navbar = ({ user, handleLogout }) => (
  <div className="navbar">
    <div className="navbar-title">Blog App</div>
    <div className="navbar-links">
      <Link to="/">home</Link>
      <Link to="/create">create</Link>
      {user ? (
        <>
          <span style={{ marginLeft: '1rem' }}>{user.name} logged in</span>
          <button onClick={handleLogout}>logout</button>
        </>
      ) : (
        <Link to="/login">login</Link>
      )}
    </div>
  </div>
)

export default Navbar
