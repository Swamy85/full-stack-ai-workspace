import { Link, useParams } from "react-router-dom";

function JobDetails() {

  const { id } = useParams();

  const jobs = [
    {
      id: "101",
      title: "Frontend Developer",
      company: "Tech Solutions",
      location: "Hyderabad",
      experience: "0-2 years",
      description:
        "Build modern and responsive React applications."
    },
    {
      id: "102",
      title: "Backend Developer",
      company: "Cloud Systems",
      location: "Bangalore",
      experience: "1-3 years",
      description:
        "Develop scalable Node.js and Express APIs."
    },
    {
      id: "103",
      title: "MERN Developer",
      company: "Startup Labs",
      location: "Hyderabad",
      experience: "Fresher",
      description:
        "Work with React, Node.js, Express and MongoDB."
    }
  ];

  // Find the job matching the URL parameter
  const job = jobs.find(
    (job) => job.id === id
  );

  // Handle invalid job ID
  if (!job) {
    return (
      <section className="page">

        <h1>Job Not Found</h1>

        <Link to="/jobs">
          Back to Jobs
        </Link>

      </section>
    );
  }

  return (
    <section className="page">

      <h1>{job.title}</h1>

      <div className="job-details">

        <p>
          <strong>Job ID:</strong> {job.id}
        </p>

        <p>
          <strong>Company:</strong> {job.company}
        </p>

        <p>
          <strong>Location:</strong> {job.location}
        </p>

        <p>
          <strong>Experience:</strong> {job.experience}
        </p>

        <p>
          <strong>Description:</strong>{" "}
          {job.description}
        </p>

      </div>

      <Link
        to="/jobs"
        className="button"
      >
        Back to Jobs
      </Link>

    </section>
  );
}

export default JobDetails;