import { useCallback, useEffect, useState } from "react";
import FeedbackForm from "./components/FeedbackForm.jsx";
import {
  fetchFeedback,
  submitFeedback
} from "./services/feedbackApi.js";
import "./App.css";

function App() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load previously saved entries when the app starts.
  const loadFeedback = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await fetchFeedback();
      setFeedbackList(result.data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeedback();
  }, [loadFeedback]);

  // Called by FeedbackForm when local validation succeeds.
  async function handleSubmitFeedback(feedback) {
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const result = await submitFeedback(feedback);

      // Add the returned database document to the top of the list.
      setFeedbackList((previousList) => [
        result.data,
        ...previousList
      ].slice(0, 20));

      setSuccess(result.message);
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="FeedbackFlow home">
          <span className="brand-mark">F</span>
          <span>FeedbackFlow</span>
        </a>
        <span className="header-tag">LISTEN · LEARN · IMPROVE</span>
      </header>

      <section className="hero">
        <span className="eyebrow">BUILT AROUND YOUR EXPERIENCE</span>
        <h1>Help us make<br />things <span>better.</span></h1>
        <p>
          A little feedback can make a big difference.
          Share your thoughts with our team.
        </p>
      </section>

      <section className="content-grid">
        <div className="intro-panel">
          <div className="intro-icon" aria-hidden="true">✳</div>
          <h2>Every opinion counts.</h2>
          <p>
            Whether you loved something or found room for improvement,
            we want to hear from you.
          </p>

          <div className="benefit">
            <span>01</span>
            <div>
              <strong>Be honest</strong>
              <p>Share your genuine experience.</p>
            </div>
          </div>

          <div className="benefit">
            <span>02</span>
            <div>
              <strong>Be specific</strong>
              <p>Tell us what worked and what did not.</p>
            </div>
          </div>

          <div className="benefit">
            <span>03</span>
            <div>
              <strong>Make an impact</strong>
              <p>Your feedback helps guide improvements.</p>
            </div>
          </div>
        </div>

        <div className="form-panel">
          {error && (
            <div className="notice error-notice" role="alert">
              <strong>Something went wrong</strong>
              <p>{error}</p>
            </div>
          )}

          {success && (
            <div className="notice success-notice" role="status">
              <strong>Thank you!</strong>
              <p>{success}</p>
            </div>
          )}

          {submitting && (
            <p className="status-text" role="status">
              Submitting your feedback...
            </p>
          )}

          <fieldset className="form-fieldset" disabled={submitting}>
            <FeedbackForm onSubmitFeedback={handleSubmitFeedback} />
          </fieldset>
        </div>
      </section>

      <section className="recent-section">
        <div className="recent-heading">
          <div>
            <span className="eyebrow">DATABASE CONNECTED</span>
            <h2>Recently received</h2>
          </div>
          <button
            className="refresh-button"
            type="button"
            onClick={loadFeedback}
            disabled={loading}
          >
            {loading ? "Loading..." : "Refresh list"}
          </button>
        </div>

        {loading ? (
          <p className="empty-state">Loading saved feedback...</p>
        ) : feedbackList.length === 0 ? (
          <p className="empty-state">
            No feedback yet. Be the first to share your thoughts!
          </p>
        ) : (
          <div className="feedback-list">
            {feedbackList.map((item) => (
              <article className="feedback-card" key={item._id}>
                <div className="feedback-card-top">
                  <div>
                    <h3>{item.fullName}</h3>
                    <span className="topic-badge">{item.topic}</span>
                  </div>
                  <span className="rating-badge">
                    ★ {item.rating}/5
                  </span>
                </div>
                <p className="feedback-message">{item.message}</p>
                <time dateTime={item.createdAt}>
                  {new Date(item.createdAt).toLocaleString()}
                </time>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="site-footer">
        FeedbackFlow · Built with React, Express and MongoDB
      </footer>
    </main>
  );
}

export default App;