//  =>  async/await doesn't replace Promises. Instead, it provides a cleaner syntax for working with Promises.

// async/await allows us to write asynchronous code in a style that looks more like normal synchronous code.

// An async function always returns a Promise



//await is used to wait for a Promise to settle and obtain its fulfilled value.

//🧩 19. Complete Practice Example — User → Orders → Details

function getUser(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({
                id:101,
                name:"swamy"
            })
        },1000)
    })
}

function getOrders(userId){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve([
                {
                    id:501,
                    product:"Laptop"
                },
                {
                    id:502,
                    product:"Mobile"
                }
            ])
        },1000)
    })
}

function getOrderDetails(orderId){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({
                orderId:orderId,
                status:"Delivered",
                amount:50000
            })
        },1000)
    })
}


async function processOrder(){
    try{
        console.log("Starting....")

        const user=await getUser();
        console.log("User:",user.name)

        const orders=await getOrders(user.id)
        console.log("Orders:",orders)

        const details=await getOrderDetails(orders[0].id)
        console.log("Order ID:", details.orderId);
        console.log("Status:", details.status);
        console.log("Amount:", details.amount);


    }catch(error){
        console.log("Error:",error.message)

    }finally{
        console.log("Process completed")
    }


}

processOrder();
console.log("Application continues....");
