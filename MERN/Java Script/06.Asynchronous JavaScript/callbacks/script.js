// //1. What is a Callback?

// A callback is:

// A function passed as an argument to another function, which is called later by that function.


function processUser(user,callback){
    setTimeout(()=>{
        if(!user){
            callback("User not found",null);
            return;
        }
        const res={
        name:user.name,
        role:"Developer"
    }
    // First argument = error
    // Second argument = result
    callback(null,res);

    },1000);
    
}
const user=null;
console.log("Starting user processing...");
processUser(user,(error,res)=>{
    if(error){
        console.log("error: ",error);
    }
    console.log("User processed successfully");
    //console.log("Name:", res.name);
    //console.log("Role:", res.role);
})
console.log("Application continues...");