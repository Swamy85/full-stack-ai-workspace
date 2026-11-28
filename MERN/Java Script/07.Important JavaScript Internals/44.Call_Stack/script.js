// Call Stack = a stack data structure that keeps track of currently executing function calls.

// it follows LIFO (Stack DS)

// Stack overflow happens when the Call Stack becomes too large.

// function test() {

//     // No base case — infinite recursion
//     test();
// }

// test();
// function longTask() {

//     // Simulate a very large synchronous computation
//     for (let i = 0; i < 10; i++) {
//         // Work happens here
//         console.log(i);
//     }
// }

// longTask();

function first(){
    console.log("1 start");
    second();
    console.log("1 end");
}
function second(){
    console.log("2 start");
    third();
    console.log("2 end");

}
function third(){
    console.log("third");
}
first();
