import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div>

      <h1>
        Welcome, {user.name} 👋
      </h1>

      <p className="dashboard-subtitle">
        Here's an overview of your job search.
      </p>

      <div className="stats-grid">

        <div className="stat-card">
          <span>Applications</span>
          <strong>3</strong>
        </div>

        <div className="stat-card">
          <span>Saved Jobs</span>
          <strong>5</strong>
        </div>

        <div className="stat-card">
          <span>Interviews</span>
          <strong>1</strong>
        </div>

        <div className="stat-card">
          <span>Profile Views</span>
          <strong>12</strong>
        </div>

      </div>

      <div className="dashboard-actions">

        <Link
          to="/jobs"
          className="primary-btn"
        >
          Find More Jobs
        </Link>

        <Link
          to="/dashboard/applications"
          className="secondary-btn"
        >
          View Applications
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;