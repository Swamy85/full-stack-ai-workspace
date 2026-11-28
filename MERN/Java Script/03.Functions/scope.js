//Scope is one of the core concepts behind closures, functions, callbacks, and React.
//Scope determines where a variable can be accessed in your JavaScript program.

//Global Scope
let nam="Swamy";
function greet(){
    console.log(nam);
    
}
greet();


//3 types of scopes---1.Global Scope---2.Function Scope---3.Block Scope

//Function Scope

function test(){
    let x=10;
    console.log(x);
}
test();




//Block Scope---let and const are block scoped 
if(true){
    let a=20;
    const b=30;
    console.log(a);
    console.log(b);
    var x=100;
    
}
console.log(x);
//console.log(a);



//Lexical Scope
//Lexical scope means scope is determined by where the code is written.

let globalValue = 1000;

function outer() {
    let outerValue = 2000;

    function inner() {
        let innerValue = 3000;

        console.log(globalValue);
        console.log(outerValue);
        console.log(innerValue);
    }

    inner();
}

outer();


//shadowing
//The inner x shadows the outer x.

let z=50;
function shadowing(){
    let z=60;
    console.log(z);
}
shadowing();