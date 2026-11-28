async function login(username,password){
    try{
        if(!username){
            throw new Error("Username is required")
        }
        if(password!=="abc@123"){
            throw new Error("Invalid password")
        }
        console.log("Login Successful")
    }catch(error){
        console.log("Login failed:",error.message)
    }finally{
        console.log("Login process completed")
    }
}
login("Swamy","abc@123")