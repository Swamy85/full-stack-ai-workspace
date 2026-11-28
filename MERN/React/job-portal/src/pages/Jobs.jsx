import { useEffect, useState } from "react";

import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

import { getJobs } from "../services/jobService";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [locationFilter, setLocationFilter] = useState("All");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // Load jobs when page starts
  const loadJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getJobs();

      setJobs(data);

    } catch (error) {
      setError(
        error.message || "Unable to load jobs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  // Search + location filtering
  const filteredJobs = jobs.filter((job) => {

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.skills.some((skill) =>
        skill.toLowerCase().includes(search)
      );

    const matchesLocation =
      locationFilter === "All" ||
      job.location === locationFilter;

    return matchesSearch && matchesLocation;
  });

  if (loading) {
    return <Loading />;
  }

  if (error && jobs.length === 0) {
    return (
      <ErrorMessage
        message={error}
        onRetry={loadJobs}
      />
    );
  }

  return (
    <div className="page-container">

      <div className="page-header">

        <h1>Find Jobs</h1>

        <p>
          Discover your next career opportunity.
        </p>

      </div>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div className="filter-container">

        <label>
          Location:
        </label>

        <select
          value={locationFilter}
          onChange={(event) =>
            setLocationFilter(event.target.value)
          }
        >
          <option value="All">All Locations</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Bengaluru">Bengaluru</option>
          <option value="Pune">Pune</option>
          <option value="Chennai">Chennai</option>
          <option value="Remote">Remote</option>
        </select>

      </div>

      {filteredJobs.length === 0 ? (
        <EmptyState
          title="No jobs found"
          message="Try changing your search or location filter."
        />
      ) : (
        <>
          <p className="result-count">
            {filteredJobs.length} jobs found
          </p>

          <div className="jobs-grid">

            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
              />
            ))}

          </div>
        </>
      )}

    </div>
  );
}

export default Jobs;