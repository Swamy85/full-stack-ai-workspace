import { useState } from "react";

function JobCard(){
  const[applications,setApplications]=useState(0);
  //create a function for increase application count
  function applyJob(){
    setApplications(applications+1);
    //setApplications(cnt=>cnt-1);
  }
  return (
    <div>
      <h2>Software Engineer</h2>
      <p>TCS</p>
      <p>Applications: {applications}</p>
      <button onClick={applyJob}>Apply</button>
    </div>
  )
}

export default JobCard;