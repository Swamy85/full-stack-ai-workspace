import {useEffect,useState} from 'react';

function JobDashboard(){
  const [jobs,setJobs]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  useEffect(()=>{
    async function fetchJobs(){
      try{
        const response=await fetch("https://exapmle.com");
        if(!response.ok){
          throw new Error("Failed to fetch jobs..!");
        }
        const data=response.jason();
        setJobs(data);
      }catch(error){
        setError(error.message);
      }finally{
        setLoading(false);
      }
      

    }
    fetchJobs();

  },[]);

  if(loading){
    return<h2>Loading jobs...</h2>
  }
  if(error){
    return <h2>Error: {error}</h2>
  }

  return (
    <div>
      <h1>
        Avvailable Jobs
      </h1>
      {jobs.length===0?(
        <p>No jobs available</p>):
        (jobs.map((job)=>(
          <div key={job.id}>
            <h2>{job.title}</h2>
            <p>{job.company}</p>

            <p>{job.location}</p>
        
        </div>
        ))
)}
    </div>
  );

}

export default JobDashboard;