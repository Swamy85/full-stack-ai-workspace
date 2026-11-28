// // A promise is an object that represents the eventual result of an asynchronous operation.

// //In simple words:
// //A Promise says: "I don't have the result yet, but I'll give you the result later."

// // const promise = new Promise((resolve, reject) => {

// //     // Perform some operation

// // });

// //callback hell => nested callbacks

// //promise 3 states
// //================================
// //1. Pending => Operation is still running.
// //2. Fulfilled => Operation completed successfully.
// //3. Rejected => Operation failed.


// //syntax
// //------------------------
// // const promise = new Promise((resolve, reject) => {

// //     // asynchronous operation

// // });

// // resolve means:

// // The operation succeeded.

// // reject means:

// // The operation failed.
// //=======================================
// const promise=new Promise((resolve,reject)=>{
//     //resolve("Success");
//     reject("Failure...");
// })

// // .then()
// //.then() handles a successful Promise result.

// // promise.then((result)=>{
// //     console.log(result);
// // })

// // .catch()
// //.catch() handles a rejected Promise.

// // .finally();
// // .finally() executes regardless of whether the Promise succeeds or fails.

// promise.finally(()=>{
//     console.log("finished");
// })
// .catch((error)=>{
//     console.log(error);
// })

//=================================

// const promise = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         resolve("Data received");
//     }, 5000);

// });

// promise.then((result) => {
//     console.log(result);
// });

// const promise = new Promise((resolve, reject) => {

//     const success = false;

//     if (success) {
//         resolve("Data loaded");
//     } else {
//         reject("Failed to load data");
//     }

// });

// promise
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

// const promise=new Promise((resolve)=>{
//     const user={
//         name:"Swamy",
//         age:22
//     }
//     resolve(user);
// })
// promise
// .then((user)=>{
//     console.log(user.name);
//     console.log(user.age);
// })
//=====================================

// const promise=new Promise((res,rej)=>{
//     rej(new Error("Failure"))
// })
// promise
// .catch((error)=>{
//     console.log(error.message);
// })

// fetch() returns a Promise.


//exapmle
//=====================================

function getUser(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const success=false;
            if(success){
                const user={
                    id:101,
                    name:"Swamy",
                    role:"Developer"
                };
                resolve(user);
            }else {

                reject("Failed to get user");

            }
        },2000);
    });
}

console.log("Request started");
getUser()
.then((user)=>{
        console.log("User received");
        console.log("ID:", user.id);
        console.log("Name:", user.name);
        console.log("Role:", user.role);
})
.catch(()=>{
    console.log("Error:");
})
.finally(()=>{
    console.log("Request completed");
})

console.log("Application continues...");

