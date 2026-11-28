import { NavLink, Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <div className="dashboard-layout">

      <aside className="dashboard-sidebar">

        <h2>Dashboard</h2>

        <nav>

          <NavLink to="/dashboard">
            Overview
          </NavLink>

          <NavLink to="/dashboard/profile">
            Profile
          </NavLink>

          <NavLink to="/dashboard/applications">
            Applications
          </NavLink>

          <NavLink to="/dashboard/saved-jobs">
            Saved Jobs
          </NavLink>

          <NavLink to="/dashboard/settings">
            Settings
          </NavLink>

        </nav>

      </aside>

      <main className="dashboard-content">

        {/* Nested pages appear here */}
        <Outlet />

      </main>

    </div>
  );
}

export default DashboardLayout;