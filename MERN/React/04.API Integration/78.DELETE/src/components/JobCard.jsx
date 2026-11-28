function JobCard({
  job,
  onDelete,
  deleting
}) {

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

      <button
        className="delete-button"
        onClick={() => onDelete(job.id)}
        disabled={deleting}
      >
        {deleting
          ? "Deleting..."
          : "Delete"}
      </button>

    </article>
  );
}

export default JobCard;