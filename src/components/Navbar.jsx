import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-student">Student</span>
        <span className="logo-portal">Portal</span>
      </div>
      <div className="nav-links">
        <Link className="nav-link" to="/">
          Home
        </Link>
        <Link className="nav-link" to="/courses">
          Courses
        </Link>
        <Link className="nav-link" to="/register">
          Register
        </Link>
        <Link className="nav-link" to="/my-courses">
          My Courses
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
