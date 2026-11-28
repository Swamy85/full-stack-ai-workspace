import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      <section className="hero">

        <div className="hero-content">

          <h1>
            Find Your Dream Job
          </h1>

          <p>
            Discover opportunities from leading companies
            and take the next step in your career.
          </p>

          <Link
            to="/jobs"
            className="primary-btn hero-btn"
          >
            Explore Jobs
          </Link>

        </div>

      </section>

      <section className="features">

        <div className="feature-card">
          <h3>🔎 Find Jobs</h3>
          <p>
            Search for jobs based on your skills,
            location and experience.
          </p>
        </div>

        <div className="feature-card">
          <h3>📄 Apply Easily</h3>
          <p>
            Apply to your preferred jobs using
            a simple application process.
          </p>
        </div>

        <div className="feature-card">
          <h3>📊 Track Applications</h3>
          <p>
            Keep track of your job applications
            from your dashboard.
          </p>
        </div>

      </section>

    </div>
  );
}

export default Home;