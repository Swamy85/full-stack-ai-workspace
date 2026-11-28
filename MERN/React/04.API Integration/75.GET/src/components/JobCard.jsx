function JobCard({ job }) {

  return (
    <article className="job-card">

      <h2>
        {job.title}
      </h2>

      <h3>
        {job.company}
      </h3>

      <p>
        📍 {job.location}
      </p>

      <p>
        📧 {job.email}
      </p>

    </article>
  );
}

export default JobCard;