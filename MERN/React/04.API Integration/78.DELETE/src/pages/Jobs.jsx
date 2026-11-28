import {
  useEffect,
  useState
} from "react";

import JobCard
  from "../components/JobCard";

import Loading
  from "../components/Loading";

import {
  deleteJob
} from "../services/jobService";

function Jobs() {

  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [deletingId, setDeletingId] =
    useState(null);


  // Fetch jobs
  const fetchJobs = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch jobs"
        );
      }

      const data =
        await response.json();

      // Convert API users into jobs
      const formattedJobs =
        data.map((user) => ({
          id: user.id,

          title:
            user.id % 2 === 0
              ? "Backend Developer"
              : "Frontend Developer",

          company:
            user.company.name,

          location:
            user.address.city
        }));

      setJobs(formattedJobs);

    } catch (error) {

      console.error(error);

      setError(
        "Unable to load jobs."
      );

    } finally {

      setLoading(false);

    }
  };


  // Delete selected job
  const handleDelete = async (jobId) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this job?"
      );

    if (!confirmed) {
      return;
    }

    try {

      setDeletingId(jobId);
      setError("");

      await deleteJob(jobId);

      // Remove deleted job from local state
      setJobs((previousJobs) =>
        previousJobs.filter(
          (job) => job.id !== jobId
        )
      );

    } catch (error) {

      console.error(error);

      setError(
        "Unable to delete job."
      );

    } finally {

      setDeletingId(null);

    }
  };


  useEffect(() => {

    fetchJobs();

  }, []);


  if (loading) {
    return <Loading />;
  }


  return (
    <section className="page">

      <div className="jobs-header">

        <div>

          <h1>
            Available Jobs
          </h1>

          <p>
            {jobs.length} jobs available
          </p>

        </div>

      </div>


      {error && (
        <p className="error">
          {error}
        </p>
      )}


      <div className="jobs-grid">

        {jobs.map((job) => (

          <JobCard
            key={job.id}
            job={job}
            onDelete={handleDelete}
            deleting={
              deletingId === job.id
            }
          />

        ))}

      </div>


      {jobs.length === 0 && (
        <p>
          No jobs available.
        </p>
      )}

    </section>
  );
}

export default Jobs;