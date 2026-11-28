import { Link } from "react-router-dom";

function Navbar() {

  return (
    <nav className="navbar">

      <h2>
        JobPortal
      </h2>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/jobs">
          Jobs
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;