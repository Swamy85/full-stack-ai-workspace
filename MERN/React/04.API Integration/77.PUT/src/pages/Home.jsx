import {
  Link
} from "react-router-dom";

function Home() {

  return (
    <section className="page">

      <h1>
        JobPortal
      </h1>

      <p>
        Manage your job listings.
      </p>

      <Link
        to="/edit-job"
        className="button"
      >
        Edit Job
      </Link>

    </section>
  );
}

export default Home;