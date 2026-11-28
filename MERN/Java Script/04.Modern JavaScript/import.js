import {add,sub} from "./export.js";
const sum=add(10,20);
const difference=sub(10,20);
console.log(sum);
console.log(difference);

//export → send something out
//import → bring something in

// import {subtract as sub} from "./export.js";
// console.log(sub(10,20));     #-10

// import {sub} from "./export.js";
// console.log(sub(20,10));//---- #10


// import {appName} from "./export.js";
// console.log(appName);