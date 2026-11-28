import {
  NavLink
} from "react-router-dom";

function Navbar() {

  return (
    <nav className="navbar">

      <h2>
        JobPortal
      </h2>

      <div className="nav-links">

        <NavLink
          to="/"
          end
        >
          Home
        </NavLink>

        <NavLink to="/edit-job">
          Edit Job
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;