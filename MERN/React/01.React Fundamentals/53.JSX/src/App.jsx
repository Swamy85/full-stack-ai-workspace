//JSX ==> JavaSCript XML

//JSX is not HTML. It is syntax that gets transformed into JavaScript.
function greet(){
  return "Hello World !";
}

//in HTML==> class="card"
//in JSX ==> className="card"

function JobList(){
  //sample job data
  const jobs=[
    {
      id:1,
      title:"Java Developer",
      company:"TCS",
      loc:"Hyderabad",
      sal:"5 LPA"
    },
    {
      id:2,
      title:"Python Developer",
      company:"TATA",
      loc:"Bangolore",
      sal:"10 LPA"
    },
    {
    id:3,
      title:"JavaScript Developer",
      company:"Tech",
      loc:"Mumbai",
      sal:"15 LPA"
    }
  ]
  return(
    <div>
      <h1>Available Jobs</h1>
      {jobs.map(job=>(
        <div>
          <h2>
            {job.title}
          </h2>
          <p>
            Company: {job.company}
          </p>
          <p>
            Location:{job.loc}
          </p>
          <p>
            Salary: {job.sal}
          </p>
          </div>
      ))}
    </div>
  )
}
























function App() {

    const name = "Swamy";
    /*This is a JSX comment*/
    const age = 22;
    const isOnline = true;
    const imgurl="https://example.com/profile.jpg";

    return <JobList/>
    return (
      
      /* Render every job */
        <div className="card">
            <h1>{name}</h1>
            <p>Age: {age}</p>
            <>
            {greet()}
            </>
            
            <div>
              <img src={imgurl} alt="Profile"></img>
              
            </div>
            <div>
              

    
        <p
            style={{
                color: isOnline
                    ? "green"
                    : "gray"
            }}
        >
            {isOnline
                ? "Online"
                : "Offline"}
        </p>
    
            </div>
        </div>
        
    );
}
// JSX Uses htmlFor
//<label for="email">      ====> HTML
//<label htmlFor="email">      ====> JSX


// in JSX, style is a JavaScript object
// <div style={{ color: "red" }}>
//     Hello
// </div>


// The outer {} means:

// JavaScript expression.

// The inner {} is:

// JavaScript object.


export default App;