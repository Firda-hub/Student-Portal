import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-student">Student</span>
        <span className="logo-portal">Portal</span>
      </div>
      <div className="nav-links">
        <NavLink className="nav-link" to="/" end>
          Home
        </NavLink>
        <NavLink className="nav-link" to="/signup">
          Signup
        </NavLink>
        <NavLink className="nav-link" to="/login">
          Login
        </NavLink>
        <NavLink className="nav-link" to="/courses">
          Courses
        </NavLink>
        <NavLink className="nav-link" to="/register">
          Register
        </NavLink>
        <NavLink className="nav-link" to="/my-courses">
          My Courses
        </NavLink>
        
      </div>
    </nav>
  );
}

export default Navbar;
