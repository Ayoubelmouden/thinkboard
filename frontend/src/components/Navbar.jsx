// components/Navbar.jsx
import { NavLink, Link } from "react-router-dom";
import { NotebookPen, Plus } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">
            <NotebookPen size={18} />
          </span>
          <span className="logo-text">ThinkNote</span>
        </Link>

        <nav className="nav-actions">
          <NavLink to="/" end className="nav-link">
            My Notes
          </NavLink>

          <Link to="/add" className="btn btn-primary">
            <Plus size={16} />
            Add Note
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
