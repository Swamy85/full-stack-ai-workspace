//promise chaining
// connecting multiple .then() methods so that the result of one asynchronous operation can be passed to the next.
// Each .then() can return a value or another Promise, which the next .then() receives.

// Promise.resolve(10)
//     .then((number) => {
//         return number * 2;
//     })
//     .then((number) => {
//         return number + 5;
//     })
//     .then((result) => {
//         console.log(result);
//     });
//===============================================
function getUser(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            const user={
                id:101,
                name:"Swamy"
            }
            resolve(user)
        },1000)
    })
}

function getOrders(userId){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            const orders=[
                {
                    id:5001,
                    product:"Laptop"
                },
                {
                    id:5002,
                    product:"Mobile"
                }
            ]
            resolve(orders)
        },2000)
    })
}

function getOrderDetails(orderId){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            const details={
                orderId:orderId,
                status:"Delivered",
                amount:50000

            }
            resolve(details)
        },3000)
    })
}


console.log("Starting....")
getUser()
.then((user)=>{
    console.log("User:",user.name);
    return getOrders(user.id);
})
.then((orders)=>{
    console.log("Orders:",orders)
    return getOrderDetails(orders[0].id)
})
.then((details)=>{
    console.log("OrderId:",details.orderId)
    console.log("Status:", details.status);
    console.log("Amount:", details.amount);
})
.catch((error)=>{
    console.log("Error:",error.message)
})
.finally(()=>{
    console.log("Process completed");
})

console.log("Application conttnues...")