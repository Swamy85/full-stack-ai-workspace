
import { useCallback, useEffect, useState } from "react";

import EventCard from "./components/EventCard.jsx";
import EventForm from "./components/EventForm.jsx";
import { createEvent, getEvents } from "./services/eventApi.js";

import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Retrieve the latest event list from the API.
  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getEvents();
      setEvents(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load events when the React component first mounts.
  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  // Create an event and refresh the list.
  async function handleCreate(eventData) {
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await createEvent(eventData);
      await loadEvents();
      setSuccess("Your event was created successfully.");
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">EVENT MANAGEMENT</p>
          <h1>Make every event count.</h1>
          <p>
            Discover what's happening and create your next event with EventDesk.
          </p>
          <a className="hero-link" href="#events">
            Explore events <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-star">✦</div>
          <div className="art-caption">IDEAS<br />IN MOTION</div>
        </div>
      </header>

      <section className="dashboard">
        <section className="panel create-panel">
          <p className="eyebrow">GET STARTED</p>
          <h2>Create an event</h2>
          <p className="panel-description">
            Add an event to the shared event catalogue.
          </p>

          <EventForm
            onCreate={handleCreate}
            submitting={submitting}
          />
        </section>

        <section className="events-section" id="events">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE COMMUNITY</p>
              <h2>Upcoming discoveries</h2>
              <p className="panel-description">
                Events stored in the EventDesk database.
              </p>
            </div>

            <button
              className="refresh-button"
              type="button"
              onClick={loadEvents}
              disabled={loading}
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          {error && (
            <div className="notice error-notice" role="alert">
              <strong>Request failed</strong>
              <p>{error}</p>
            </div>
          )}

          {success && !error && (
            <div className="notice success-notice" role="status">
              {success}
            </div>
          )}

          <div className="event-count">
            <span>Events available</span>
            <strong>{events.length}</strong>
          </div>

          {loading ? (
            <div className="empty-state">
              Loading events from the API...
            </div>
          ) : events.length > 0 ? (
            <div className="event-list">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon" aria-hidden="true">✦</div>
              <h3>No events yet</h3>
              <p>Create the first event using the form to get started.</p>
            </div>
          )}
        </section>
      </section>

      <footer className="page-footer">
        <span>EventDesk</span>
        <span>React · Express · MongoDB</span>
      </footer>
    </main>
  );
}

export default App;
