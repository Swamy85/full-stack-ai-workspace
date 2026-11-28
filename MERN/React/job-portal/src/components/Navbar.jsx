import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link to="/" className="logo">
        JobPortal
      </Link>

      {/* Main navigation */}
      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/jobs">Jobs</Link>

        {isAuthenticated ? (
          <>
            <Link to="/dashboard">Dashboard</Link>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>

            <span className="welcome">
              Hi, {user.name}
            </span>
          </>
        ) : (
          <Link
            to="/login"
            className="login-btn"
          >
            Login
          </Link>
        )}

      </div>
    </nav>
  );
}

export default Navbar;