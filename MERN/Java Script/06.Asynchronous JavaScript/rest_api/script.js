// API = Application Programming Interface
// An API allows two software systems to communicate with each other

// REST => Representational State Transfer.
//==========================================
// A REST API is an API designed around resources and standard HTTP methods.

//   /api/users
// the above represents the users resources

// REST Uses HTTP Methods ( GET->read, PUT->update, POST->create, PATCH, DELETE)

async function searchJobs(){
    try{
        const role="Java"
        const location="Hyderabad";

        const url=`/api/jobs?role=${role}&location=${location}`;

        const response=await fetch(url);

        if(!response.ok){
            throw new Error(`Failed to fetch jobs: ${response.status}`);

        }

        const jobs=await response.json();

        console.log(jobs);
    }catch(error){
        console.log("Error:", error.message );
    }
}
searchJobs();

//const query = new URLSearchParams({
//             role: role,
//             location: location
//         });

//         const url = `/api/jobs?${query}`;
