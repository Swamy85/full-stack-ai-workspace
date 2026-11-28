import { useState } from "react";
import {
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Login from "./pages/Login";

import DashboardLayout
  from "./layouts/DashboardLayout";

import DashboardHome
  from "./pages/dashboard/DashboardHome";

import Profile
  from "./pages/dashboard/Profile";

import Applications
  from "./pages/dashboard/Applications";

import Settings
  from "./pages/dashboard/Settings";

import "./App.css";

function App() {

  const [isAuthenticated, setIsAuthenticated] =
    useState(false);

  return (
    <>
      <Navbar
        isAuthenticated={isAuthenticated}
        setIsAuthenticated={setIsAuthenticated}
      />

      <main className="container">

        <Routes>

          {/* Public routes */}

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/jobs"
            element={<Jobs />}
          />

          <Route
            path="/login"
            element={
              <Login
                setIsAuthenticated={
                  setIsAuthenticated
                }
              />
            }
          />

          {/* Protected routes */}

          <Route
            element={
              <ProtectedRoute
                isAuthenticated={
                  isAuthenticated
                }
              />
            }
          >

            <Route
              path="/dashboard"
              element={<DashboardLayout />}
            >

              <Route
                index
                element={<DashboardHome />}
              />

              <Route
                path="profile"
                element={<Profile />}
              />

              <Route
                path="applications"
                element={<Applications />}
              />

              <Route
                path="settings"
                element={<Settings />}
              />

            </Route>

          </Route>

        </Routes>

      </main>
    </>
  );
}

export default App;