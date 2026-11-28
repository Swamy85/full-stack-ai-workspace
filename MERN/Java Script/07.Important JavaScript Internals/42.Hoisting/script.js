// Hoisting is JavaScript's behavior of processing declarations before executing the code. 

//Temporal Dead Zone (TDZ)
//=============================
//The Temporal Dead Zone is the period between entering a scope and the point where a let or const variable is initialized.


console.log(a);
var a=10;
sayHello();
function sayHello(){
    console.log("Hello Swamy");
}
console.log(a);