function JobCard({job}){
  return (
    <div>
      <h2>{job.title}</h2>
      <p>Company: {job.company}</p>
      <p>Location: {job.location}</p>
      <p>Salary: {job.salary}</p>
    </div>
  )
}

function App(){
  const jobs=[
    {
      id: 101,
      title: "Java Developer",
      company: "TCS",
      location: "Hyderabad",
      salary: "₹7 LPA"
    },
    {
      id: 102,
      title: "React Developer",
      company: "Infosys",
      location: "Bangalore",
      salary: "₹6 LPA"
    },
    {
      id: 103,
      title: "Backend Developer",
      company: "Wipro",
      location: "Pune",
      salary: "₹6.5 LPA"
    }
  ];
  return(
    <div>
      <h1>Available Jobs</h1>
      {jobs.map((job)=>(
        <JobCard
        key={job.id}
        job={job}
        />
      ))}
    </div>
  )
}

export default App;