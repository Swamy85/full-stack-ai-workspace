import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import DashboardLayout from "./layouts/DashboardLayout";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Login from "./pages/Login";

import Dashboard from "./pages/dashboard/Dashboard";
import Profile from "./pages/dashboard/Profile";
import Applications from "./pages/dashboard/Applications";
import SavedJobs from "./pages/dashboard/SavedJobs";
import Settings from "./pages/dashboard/Settings";

function App() {
  return (
    <>
      {/* Navigation appears on every page */}
      <Navbar />

      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/jobs"
          element={<Jobs />}
        />

        <Route
          path="/jobs/:id"
          element={<JobDetails />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        {/* ================= PROTECTED ROUTES ================= */}

        <Route element={<ProtectedRoute />}>

          <Route
            path="/dashboard"
            element={<DashboardLayout />}
          >

            {/* /dashboard */}
            <Route
              index
              element={<Dashboard />}
            />

            {/* /dashboard/profile */}
            <Route
              path="profile"
              element={<Profile />}
            />

            {/* /dashboard/applications */}
            <Route
              path="applications"
              element={<Applications />}
            />

            {/* /dashboard/saved-jobs */}
            <Route
              path="saved-jobs"
              element={<SavedJobs />}
            />

            {/* /dashboard/settings */}
            <Route
              path="settings"
              element={<Settings />}
            />

          </Route>

        </Route>

        {/* 404 route */}
        <Route
          path="*"
          element={
            <div className="not-found">
              <h1>404</h1>
              <p>Page not found.</p>
            </div>
          }
        />

      </Routes>
    </>
  );
}

export default App;