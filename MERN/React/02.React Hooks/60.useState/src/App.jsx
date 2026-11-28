import {useState} from 'react';

function App(){
  const [jobs,setJobs]=useState([
    {
      id: 1,
      title: "Java Developer",
      company: "TCS",
      applied: false
    },
    {
      id: 2,
      title: "React Developer",
      company: "Infosys",
      applied: false
    },
    {
      id: 3,
      title: "Backend Developer",
      company: "Wipro",
      applied: false
    }
  ]);

  function applyForJob(id){
    setJobs(prevJobs=>
      prevJobs.map(job=>
        job.id===id
        ? {...job,applied:true}
        :job
      )
    );
  }
  return (
    <div>
      <h1>Job Portal</h1>
      {jobs.map((job)=>(
        <div key={job.id}>
          <h2>{job.title}</h2>
          <p>{job.company}</p>
          <button onClick={()=>applyForJob(job.id)} disabled={job.applied}>{job.applied?"Applied":"Apply"}</button>
          
          </div>
      ))}
    </div>
  )
}

export default App;