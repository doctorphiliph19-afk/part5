import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = ({ user, handleLogout }) => (
  <div className="navbar">
    <div className="navbar-title">Blog App</div>
    <div className="navbar-links">
      <Link to="/">BLOGS</Link>
      {user && <Link to="/create">NEW BLOG</Link>}
      {user ? (
        <button onClick={handleLogout}>LOGOUT</button>
      ) : (
        <Link to="/login">LOGIN</Link>
      )}
    </div>
  </div>
)

export default Navbar
