import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="page">

      <h1>Welcome to JobPortal</h1>

      <p>
        Find your next career opportunity.
      </p>

      <Link
        to="/jobs"
        className="button"
      >
        Explore Jobs
      </Link>

    </section>
  );
}

export default Home;