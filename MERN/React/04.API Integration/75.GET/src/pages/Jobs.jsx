import {
  useEffect,
  useState
} from "react";

import JobCard
  from "../components/JobCard";

import Loading
  from "../components/Loading";

import {
  getJobs
} from "../services/jobService";

function Jobs() {

  const [jobs, setJobs] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const fetchJobs = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getJobs();

      setJobs(data);

    } catch (error) {

      console.error(error);

      setError(
        "Unable to load jobs."
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    fetchJobs();

  }, []);

  // Loading state
  if (loading) {
    return <Loading />;
  }

  // Error state
  if (error) {

    return (
      <section className="page">

        <h1>Jobs</h1>

        <p className="error">
          {error}
        </p>

        <button onClick={fetchJobs}>
          Try Again
        </button>

      </section>
    );
  }

  return (
    <section className="page">

      <div className="jobs-header">

        <div>

          <h1>
            Available Jobs
          </h1>

          <p>
            {jobs.length} jobs found
          </p>

        </div>

      </div>

      <div className="jobs-grid">

        {jobs.map((job) => (

          <JobCard
            key={job.id}
            job={job}
          />

        ))}

      </div>

    </section>
  );
}

export default Jobs;