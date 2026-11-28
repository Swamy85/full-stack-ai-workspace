
import { useCallback, useEffect, useMemo, useState } from "react";

import CourseCard from "./components/CourseCard.jsx";
import CourseForm from "./components/CourseForm.jsx";
import { addCourse, fetchCourses } from "./services/courseService.js";

import "./App.css";

function App() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load courses from the Express API.
  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchCourses();
      setCourses(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch the initial list when the application mounts.
  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  // Create a course, then refresh the list from the backend.
  async function handleCreateCourse(courseData) {
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await addCourse(courseData);
      await loadCourses();
      setSuccess("Course saved successfully.");
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    } finally {
      setSubmitting(false);
    }
  }

  // Search locally across title, instructor, and category.
  const filteredCourses = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    if (!searchTerm) {
      return courses;
    }

    return courses.filter((course) => {
      const searchableText = [
        course.title,
        course.instructor,
        course.category,
        course.level
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(searchTerm);
    });
  }, [courses, search]);

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">FULL-STACK LEARNING DEMO</p>
        <h1>Course Explorer</h1>
        <p>
          Discover courses, explore learning categories, and add new courses
          through a React and Express application.
        </p>

        <div className="hero-stats">
          <div>
            <strong>{courses.length}</strong>
            <span>Total courses</span>
          </div>
          <div>
            <strong>{filteredCourses.length}</strong>
            <span>Matching courses</span>
          </div>
        </div>
      </header>

      <section className="workspace">
        <section className="panel form-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CREATE</p>
              <h2>Add a course</h2>
            </div>
          </div>

          <CourseForm
            onCreateCourse={handleCreateCourse}
            submitting={submitting}
          />
        </section>

        <section className="panel list-panel">
          <div className="section-heading list-heading">
            <div>
              <p className="eyebrow">EXPLORE</p>
              <h2>Available courses</h2>
            </div>

            <button
              type="button"
              className="secondary-button"
              onClick={loadCourses}
              disabled={loading}
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          <label className="search-label" htmlFor="course-search">
            Search by title, instructor, category, or level
          </label>
          <input
            id="course-search"
            className="search-input"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Try React, Database, Beginner..."
          />

          {error && (
            <div className="notice error-notice" role="alert">
              <strong>Something went wrong</strong>
              <p>{error}</p>
            </div>
          )}

          {success && !error && (
            <div className="notice success-notice" role="status">
              {success}
            </div>
          )}

          {loading ? (
            <div className="empty-state">
              <p>Loading courses from the backend...</p>
            </div>
          ) : filteredCourses.length > 0 ? (
            <div className="course-grid">
              {filteredCourses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>
                {courses.length === 0
                  ? "No courses yet"
                  : "No matching courses"}
              </h3>
              <p>
                {courses.length === 0
                  ? "Add your first course using the form."
                  : "Try another search term or clear the search field."}
              </p>
            </div>
          )}
        </section>
      </section>

      <footer className="app-footer">
        React frontend · Express REST API · MongoDB database
      </footer>
    </main>
  );
}

export default App;
