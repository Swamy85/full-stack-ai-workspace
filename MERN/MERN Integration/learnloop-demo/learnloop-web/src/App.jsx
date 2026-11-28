
import { useCallback, useEffect, useMemo, useState } from "react";

import ResourceCard from "./components/ResourceCard.jsx";
import ResourceForm from "./components/ResourceForm.jsx";
import { createResource, getResources } from "./services/resourceApi.js";

import "./App.css";

function App() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Retrieve resources using the frontend API service.
  const loadResources = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getResources();
      setResources(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load data when the application first mounts.
  useEffect(() => {
    loadResources();
  }, [loadResources]);

  // Create a resource through the API service.
  async function handleCreate(resourceData) {
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await createResource(resourceData);
      await loadResources();
      setSuccess("Resource added successfully.");
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    } finally {
      setSubmitting(false);
    }
  }

  // Filter the resources already loaded from the API.
  const filteredResources = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) {
      return resources;
    }

    return resources.filter((resource) => {
      const searchableText = [
        resource.title,
        resource.category,
        resource.resourceType
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(term);
    });
  }, [resources, search]);

  return (
    <main className="page-shell">
      <header className="hero">
        <p className="eyebrow">YOUR LEARNING LIBRARY</p>
        <h1>LearnLoop</h1>
        <p>
          Keep your favorite learning resources organized in one place.
        </p>

        <div className="hero-stats">
          <div>
            <strong>{resources.length}</strong>
            <span>Total resources</span>
          </div>
          <div>
            <strong>{filteredResources.length}</strong>
            <span>Matching results</span>
          </div>
        </div>
      </header>

      <section className="workspace">
        <section className="panel">
          <p className="eyebrow">BUILD YOUR LIBRARY</p>
          <h2>Add a resource</h2>
          <p className="description">
            Save a course, article, video, or documentation link.
          </p>

          <ResourceForm
            onCreate={handleCreate}
            submitting={submitting}
          />
        </section>

        <section className="library-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR COLLECTION</p>
              <h2>Learning resources</h2>
            </div>

            <button
              type="button"
              className="refresh-button"
              onClick={loadResources}
              disabled={loading}
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          <label htmlFor="resource-search" className="search-label">
            Search by title, category, or type
          </label>
          <input
            id="resource-search"
            className="search-input"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Try JavaScript, Database, Video..."
          />

          {error && (
            <div className="notice error-notice" role="alert">
              <strong>API request failed</strong>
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
              Loading resources from the backend...
            </div>
          ) : filteredResources.length > 0 ? (
            <div className="resource-grid">
              {filteredResources.map((resource) => (
                <ResourceCard
                  key={resource._id}
                  resource={resource}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>
                {resources.length === 0
                  ? "Your library is empty"
                  : "No matching resources"}
              </h3>
              <p>
                {resources.length === 0
                  ? "Add your first learning resource using the form."
                  : "Try another search term or clear the search field."}
              </p>
            </div>
          )}
        </section>
      </section>

      <footer className="page-footer">
        React frontend · Reusable API service · Express · MongoDB
      </footer>
    </main>
  );
}

export default App;
