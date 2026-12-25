import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="logo">&lt;/&gt;</span>
        <span className="brand-name">DevBlog</span>
        <span className="brand-sub">/ CSEC DEV BOOTCAMP</span>
      </Link>
      <div className="nav-links">
        <NavLink to="/" end className={linkClass}>
          Posts
        </NavLink>
        <NavLink to="/new" className={linkClass}>
          New Post
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
