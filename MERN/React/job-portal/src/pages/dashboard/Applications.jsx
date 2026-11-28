import { useEffect, useState } from "react";

import Loading from "../../components/Loading";
import EmptyState from "../../components/EmptyState";
import ErrorMessage from "../../components/ErrorMessage";

import {
  getApplications
} from "../../services/jobService";

function Applications() {
  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const loadApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getApplications();

      setApplications(data);

    } catch (error) {
      setError(
        error.message ||
        "Unable to load applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={loadApplications}
      />
    );
  }

  return (
    <div>

      <h1>My Applications</h1>

      {applications.length === 0 ? (
        <EmptyState
          title="No applications yet"
          message="Apply for jobs to see them here."
        />
      ) : (
        <div className="applications-list">

          {applications.map((application) => (
            <div
              key={application.id}
              className="application-card"
            >

              <div>
                <h3>
                  {application.jobTitle}
                </h3>

                <p>
                  {application.email}
                </p>
              </div>

              <span className="status">
                {application.status}
              </span>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Applications;