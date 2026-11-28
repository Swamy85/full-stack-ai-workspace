import {
  NavLink,
  Outlet
} from "react-router-dom";

function DashboardLayout() {

  return (
    <div className="dashboard">

      <aside className="sidebar">

        <h2>Dashboard</h2>

        <nav>

          <NavLink to="/dashboard">
            Home
          </NavLink>

          <NavLink to="/dashboard/profile">
            Profile
          </NavLink>

          <NavLink to="/dashboard/applications">
            Applications
          </NavLink>

          <NavLink to="/dashboard/settings">
            Settings
          </NavLink>

        </nav>

      </aside>

      <section className="dashboard-content">

        <Outlet />

      </section>

    </div>
  );
}

export default DashboardLayout;