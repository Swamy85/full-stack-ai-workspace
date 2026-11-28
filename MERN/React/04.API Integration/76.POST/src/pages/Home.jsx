import {
  Link
} from "react-router-dom";

function Home() {

  return (
    <section className="page">

      <h1>
        Welcome to JobPortal
      </h1>

      <p>
        Find your next opportunity.
      </p>

      <Link
        to="/apply"
        className="button"
      >
        Apply for a Job
      </Link>

    </section>
  );
}

export default Home;