function JobCard({title,company,loc,sal}){
  return (
    <div className="job-card">
      <h2>{title}</h2>
      <p>Company:{company}</p>
      <p>Location:{loc}</p>
      <p>Salary:{sal}</p>
      <button>Apply</button>
    </div>
  );
}

function App(){
  const jobs=[
    {
      id:1,
      title:"Software Engineer",
      company:"TCS",
      loc:"Hyderabad",
      sal:"$10,000"
    },
    {
      id:2,
      title:"Frontend Developer",
      company:"Wipr",
      loc:"Mumbai",
      sal:"$20,000"
    },
    {
      id:3,
      title:"Full Stack Developer",
      company:"Infosys",
      loc:"Delhi",
      sal:"$30,000"
    }
  ];

  return (
    <div>
      <h1>Latest Jobs</h1>
      {jobs.map((job)=>(
        <JobCard
        
        title={job.title}
        company={job.company}
        loc={job.loc}
        sal={job.sal}
        />

      ))}
    </div>
  )
}

export default App;