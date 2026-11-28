import {
  NavLink,
  useNavigate
} from "react-router-dom";

function Navbar({
  isAuthenticated,
  setIsAuthenticated
}) {

  const navigate = useNavigate();

  const handleLogout = () => {

    // Remove authentication
    setIsAuthenticated(false);

    // Go to login
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <h2>JobPortal</h2>

      <div className="nav-links">

        <NavLink to="/">
          Home
        </NavLink>

        <NavLink to="/jobs">
          Jobs
        </NavLink>

        {isAuthenticated && (
          <NavLink to="/dashboard">
            Dashboard
          </NavLink>
        )}

        {!isAuthenticated && (
          <NavLink to="/login">
            Login
          </NavLink>
        )}

        {isAuthenticated && (
          <button
            onClick={handleLogout}
          >
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;