import { useState } from "react";
import { loginAccount } from "./services/authService.js";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value
    }));

    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setUser(null);

    const email = form.email.trim();

    if (!email || !form.password) {
      setError("Enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const result = await loginAccount({
        email,
        password: form.password
      });

      setUser(result.data);

      // Clear the password after successful login.
      setForm({
        email: "",
        password: ""
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleLogoutDemo() {
    // This only clears the local demo state.
    // Real logout will be implemented with session/token handling later.
    setUser(null);
    setForm({
      email: "",
      password: ""
    });
    setError("");
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="brand">
          <span className="brand-icon">A</span>
          <span>AccessPoint</span>
        </div>

        {!user ? (
          <>
            <div className="heading">
              <p className="eyebrow">WELCOME BACK</p>
              <h1>Sign in to continue</h1>
              <p>Access your account and continue your journey.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                maxLength={254}
                required
                disabled={loading}
              />

              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                minLength={8}
                maxLength={72}
                required
                disabled={loading}
              />

              {error && (
                <div className="feedback error" role="alert">
                  {error}
                </div>
              )}

              <button type="submit" disabled={loading}>
                {loading ? "Signing in..." : "Sign in →"}
              </button>
            </form>

            <p className="helper-text">
              Use an account created with the JoinWise registration project.
            </p>
          </>
        ) : (
          <div className="welcome-panel">
            <div className="success-icon">✓</div>

            <p className="eyebrow">LOGIN SUCCESSFUL</p>
            <h1>Welcome, {user.name}!</h1>
            <p>You have successfully verified your credentials.</p>

            <div className="account-details">
              <span>Account name</span>
              <strong>{user.name}</strong>

              <span>Email address</span>
              <strong>{user.email}</strong>
            </div>

            <button onClick={handleLogoutDemo}>
              Return to login
            </button>

            <p className="helper-text">
              This demo does not create a persistent login session yet.
            </p>
          </div>
        )}
      </section>

      <footer className="page-footer">
        AccessPoint · Secure credential verification
      </footer>
    </main>
  );
}

export default App;