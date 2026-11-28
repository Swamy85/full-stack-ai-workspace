import {useState} from 'react';

function JobCard({title,company}){

  const [applied,setApplied]=useState(false);

  function handleApply(){
    setApplied(true);
  }
  
  return(
    <div>
      <h2>{title}</h2>
      <p>{company}</p>

      {applied?(<button disabled>Applied</button>):(<button onClick={handleApply}>Apply</button>)}

      {applied &&(<p>Application submitted successfully !</p>)}


    </div>
  )

}

function App(){
  const jobs=[
    {
      id: 1,
      title: "Java Developer",
      company: "TCS"
    },
    {
      id: 2,
      title: "React Developer",
      company: "Infosys"
    }
  ]

  return(
    <div>
      <h1>Available Jobs</h1>
      {jobs.map((job)=>(
        <JobCard
        key={job.id}
        title={job.title}
        company={job.company}/>
      ))}
    </div>
  )
}

export default App;