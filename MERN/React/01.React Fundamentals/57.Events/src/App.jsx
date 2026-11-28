import {useState} from 'react';

function JobCard({title, company}){
  function handleApply(){
    alert(`Applied for ${title} at ${company}`);
  }
  return (
    <div>
      <h2>{title}</h2>
      <h2>{company}</h2>

      <button onClick={handleApply}>Apply</button>

    </div>
  )
}

function App(){
  const[ search, setSearch]=useState("");
  const jobs=[
    {
      id:1,
      title:"Java Developer",
      company:"TCS"
    },
    {
      id:2,
      title:"Frontend Developer",
      company:"Infosys"
    },
    {
      id:3,
      title:"React Developer",
      company:"Wipro"
    }
  ];
  
  const filteredJobs=jobs.filter((job)=>
  job.title.toLowerCase().includes(search.toLowerCase())
)

return (
  <div>
    <h1> Job Portal</h1>
    <input type="text" 
    value={search} 
    onChange={(event)=>setSearch(event.target.value)}
    placeholder="Search jobs..."/>

    {filteredJobs.map((job)=>(
      <JobCard
      key={job.id}
      title={job.title}
      company={job.company}/>
    ))}

  </div>
)
}

export default App;