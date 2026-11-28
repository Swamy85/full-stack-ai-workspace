// // //The fetch() API allows JavaScript to communicate with a server/API.
// // //The Fetch API is a browser API used to make HTTP requests.
// // //fetch() is asynchronous and returns a Promise.
// // //syntax
// // //=============================
// // // fetch("URL")
// // //     .then((response) => {
// // //         // Process the response
// // //     })
// // //     .catch((error) => {
// // //         // Handle errors
// // //     });

// // const result = fetch("https://example.com");

// // console.log(result);

// // fetch("https://jsonplaceholder.typicode.com/users")
// //     .then((response) => {

// //         // Display the Response object
// //         console.log(response);
// //         console.log(response.status)
// //         console.log(response.ok)
// //     });

// // //5. response.status
// // //The HTTP status code tells us what happened.
// // // 200 → Success
// // // 201 → Created
// // // 400 → Bad Request
// // // 401 → Unauthorized
// // // 403 → Forbidden
// // // 404 → Not Found
// // // 500 → Server Error

// // // response.ok
// // //================================
// // // response.ok tells us whether the HTTP response was successful.

// // fetch("https://example.com/invalid-page")
// //     .then((response) => {

// //         // Manually convert HTTP failure into an Error
// //         if (!response.ok) {
// //             throw new Error(`HTTP Error: ${response.status}`);
// //         }

// //         return response.json();
// //     })
// //     .then((data) => {
// //         console.log(data);
// //     })
// //     .catch((error) => {
// //         console.log(error.message);
// //     });


// // async function getUsers() {

// //     try {

// //         // Send GET request
// //         const response = await fetch(
// //             "https://jsonplaceholder.typicode.com/users"
// //         );

// //         // Check HTTP status
// //         if (!response.ok) {
// //             throw new Error(`Request failed: ${response.status}`);
// //         }

// //         // Convert response to JavaScript data
// //         const users = await response.json();

// //         // Display users
// //         console.log(users);

// //     } catch (error) {

// //         // Handle errors
// //         console.log("Error:", error.message);
// //     }
// // }

// // // Call the function
// // getUsers();

// // //GET Request

// // //A GET request is used to retrieve data.
// // //by default => fetch(url)

// // // POST Request

// // // A POST request is generally used to create/send data.

// // // fetch(url, {
// // //     method: "POST",

// // //     headers: {
// // //         "Content-Type": "application/json"
// // //     },

// // //     body: JSON.stringify({
// // //         name: "Swamy",
// // //         role: "Developer"
// // //     })
// // // });

// // //example 

// async function createUser() {

//     try {

//         // Send POST request
//         const response = await fetch(
//             "https://jsonplaceholder.typicode.com/users",
//             {
//                 method: "POST",

//                 // Tell the server that we're sending JSON
//                 headers: {
//                     "Content-Type": "application/json"
//                 },

//                 // Convert JavaScript object into JSON
//                 body: JSON.stringify({
//                     name: "Swamy",
//                     role: "Developer"
//                 })
//             }
//         );

//         // Check HTTP response
//         if (!response.ok) {
//             throw new Error("Failed to create user");
//         }

//         // Convert server response into JavaScript
//         const user = await response.json();

//         console.log(user);

//     } catch (error) {

//         // Handle errors
//         console.log("Error:", error.message);
//     }
// }

// createUser();

// // // SEND data → JSON.stringify()

// // // RECEIVE data → response.json()


// // //PUT request
// // //-------------------------------------------------
// // //PUT is generally used to update an existing resource.

// async function updateUser() {

//     try {

//         // Send PUT request
//         const response = await fetch(
//             "https://jsonplaceholder.typicode.com/users/1",
//             {
//                 method: "PUT",

//                 headers: {
//                     "Content-Type": "application/json"
//                 },

//                 // Send updated data
//                 body: JSON.stringify({
//                     name: "Swamy Updated",
//                     role: "Full Stack Developer"
//                 })
//             }
//         );

//         // Check response
//         if (!response.ok) {
//             throw new Error("Failed to update user");
//         }

//         const user = await response.json();

//         console.log(user);

//     } catch (error) {
//         console.log(error.message);
//     }
// }

// updateUser();

// //PATCH request
// //PATCH is commonly used when updating part of a resource.

// //DELETE is used to remove a resource.

async function getFirstUser(){
    try{
        const response= await fetch("https://jsonplaceholder.typicode.com/users")
        if(!response.ok){
            throw new Error(`HTTP Error: ${response.status}`)

        }
        const users=await response.json()

        const firstUser=users[0]
         console.log(`First User: ${firstUser.name}`)
    }catch(error){
        console.log("Error:",error.message)
    }

}

getFirstUser()