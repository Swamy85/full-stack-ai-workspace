import { useState } from "react";

import {
  updateJob
} from "../services/jobService";

function JobEditor() {

  const [job, setJob] = useState({
    title: "Frontend Developer",
    company: "TCS",
    location: "Hyderabad",
    salary: "5 LPA"
  });

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setJob((previousJob) => ({
      ...previousJob,
      [name]: value
    }));
  };

  const handleUpdate = async (e) => {

    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {

      const updatedJob =
        await updateJob(1, job);

      console.log(
        "Updated job:",
        updatedJob
      );

      setMessage(
        "Job updated successfully!"
      );

    } catch (error) {

      console.error(error);

      setError(
        "Unable to update job."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <form
      className="job-form"
      onSubmit={handleUpdate}
    >

      <h2>
        Edit Job
      </h2>

      <label>
        Job Title
      </label>

      <input
        name="title"
        value={job.title}
        onChange={handleChange}
      />

      <label>
        Company
      </label>

      <input
        name="company"
        value={job.company}
        onChange={handleChange}
      />

      <label>
        Location
      </label>

      <input
        name="location"
        value={job.location}
        onChange={handleChange}
      />

      <label>
        Salary
      </label>

      <input
        name="salary"
        value={job.salary}
        onChange={handleChange}
      />

      {message && (
        <p className="success">
          {message}
        </p>
      )}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
      >
        {loading
          ? "Updating..."
          : "Update Job"}
      </button>

    </form>
  );
}

export default JobEditor;