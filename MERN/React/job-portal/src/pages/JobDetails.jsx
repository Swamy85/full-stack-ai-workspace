import { useEffect, useState } from "react";
import {
  Link,
  useParams
} from "react-router-dom";

import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

import {
  getJobById
} from "../services/jobService";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const loadJob = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getJobById(id);

      setJob(data);

    } catch (error) {
      setError(
        error.message || "Unable to load job."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJob();
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={loadJob}
      />
    );
  }

  return (
    <div className="page-container">

      <Link
        to="/jobs"
        className="back-link"
      >
        ← Back to Jobs
      </Link>

      <div className="job-details">

        <div className="job-details-header">

          <div>
            <h1>{job.title}</h1>

            <h3>
              {job.company}
            </h3>
          </div>

          <span className="job-type">
            {job.type}
          </span>

        </div>

        <div className="job-info large">

          <span>
            📍 {job.location}
          </span>

          <span>
            💰 {job.salary}
          </span>

          <span>
            🧑‍💻 {job.experience}
          </span>

        </div>

        <hr />

        <h2>Job Description</h2>

        <p>
          We are looking for a talented{" "}
          {job.title} to join our growing team.
          You will work with experienced developers
          and contribute to real-world projects.
        </p>

        <h2>Required Skills</h2>

        <div className="skills">

          {job.skills.map((skill) => (
            <span
              key={skill}
              className="skill"
            >
              {skill}
            </span>
          ))}

        </div>

        <Link
          to={`/jobs/${job.id}/apply`}
          className="primary-btn apply-btn"
        >
          Apply Now
        </Link>

      </div>

    </div>
  );
}

export default JobDetails;