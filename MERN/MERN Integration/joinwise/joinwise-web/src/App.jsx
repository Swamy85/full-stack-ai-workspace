import { useState } from "react";
import { registerAccount } from "./services/authService.js";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value
    }));

    // Clear old feedback when the user edits the form.
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const name = form.name.trim();
    const email = form.email.trim();

    if (name.length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (!email) {
      setError("Enter your email address.");
      return;
    }

    if (form.password.length < 8 || form.password.length > 72) {
      setError("Password must contain 8–72 characters.");
      return;
    }

    setLoading(true);

    try {
      const result = await registerAccount({
        name,
        email,
        password: form.password
      });

      setSuccess(
        `Welcome, ${result.data.name}! Your account has been created.`
      );

      setForm({
        name: "",
        email: "",
        password: ""
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="register-page">
      <section className="register-card">
        <div className="brand">
          <span className="brand-icon">J</span>
          <span>JoinWise</span>
        </div>

        <div className="heading">
          <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
          <h1>Create your account</h1>
          <p>
            Join the community and get ready for your next opportunity.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            minLength={2}
            maxLength={60}
            autoComplete="name"
            required
            disabled={loading}
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            maxLength={254}
            autoComplete="email"
            required
            disabled={loading}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="At least 8 characters"
            value={form.password}
            onChange={handleChange}
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            required
            disabled={loading}
          />

          <p className="field-hint">
            Choose a password that you do not use on other websites.
          </p>

          {error && (
            <div className="feedback error" role="alert">
              {error}
            </div>
          )}

          {success && (
            <div className="feedback success" role="status">
              {success}
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="terms-note">
          By creating an account, you agree to the site's terms and privacy
          policy.
        </p>
      </section>

      <footer className="page-footer">
        JoinWise · Learn, grow, and find your next opportunity.
      </footer>
    </main>
  );
}

export default App;