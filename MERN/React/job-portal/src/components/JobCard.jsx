import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="job-card">

      <div className="job-header">

        <div>
          <h3>{job.title}</h3>
          <p className="company">{job.company}</p>
        </div>

        <span className="job-type">
          {job.type}
        </span>

      </div>

      <div className="job-info">

        <span>📍 {job.location}</span>

        <span>💰 {job.salary}</span>

        <span>🧑‍💻 {job.experience}</span>

      </div>

      <div className="skills">

        {job.skills.map((skill) => (
          <span key={skill} className="skill">
            {skill}
          </span>
        ))}

      </div>

      <Link
        to={`/jobs/${job.id}`}
        className="primary-btn"
      >
        View Details
      </Link>

    </div>
  );
}

export default JobCard;