import { useEffect, useState } from "react";

import EmptyState from "../../components/EmptyState";
import JobCard from "../../components/JobCard";

import {
  getJobs,
  removeSavedJob
} from "../../services/jobService";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {

    const loadSavedJobs = async () => {

      const storedIds = JSON.parse(
        localStorage.getItem("savedJobs") || "[]"
      );

      const allJobs = await getJobs();

      const filtered = allJobs.filter((job) =>
        storedIds.includes(job.id)
      );

      setSavedJobs(filtered);
    };

    loadSavedJobs();

  }, []);

  const handleRemove = async (jobId) => {

    await removeSavedJob(jobId);

    setSavedJobs((previousJobs) =>
      previousJobs.filter(
        (job) => job.id !== jobId
      )
    );
  };

  return (
    <div>

      <h1>Saved Jobs</h1>

      {savedJobs.length === 0 ? (
        <EmptyState
          title="No saved jobs"
          message="Save jobs you're interested in."
        />
      ) : (
        <div className="jobs-grid">

          {savedJobs.map((job) => (
            <div key={job.id}>

              <JobCard job={job} />

              <button
                className="danger-btn"
                onClick={() =>
                  handleRemove(job.id)
                }
              >
                Remove Saved Job
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default SavedJobs;