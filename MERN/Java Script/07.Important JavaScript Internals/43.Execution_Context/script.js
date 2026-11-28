// An execution context is the environment in which JavaScript code is evaluated and executed.
// Execution Context = the environment JavaScript creates to run your code.

//  There are 3 concepts 
// Execution Context
// │
// ├── Global Execution Context
// │
// ├── Function Execution Context
// │
// └── Eval Execution Context
//================================
// 1. Global Execution context

// Global Execution Context
// │
// ├── Global variables
// ├── Global functions
// ├── Scope information
// └── `this`

// 2. Function Execution Context
// 3. Eval Execution Context


var x=10;
function outer(){
    var y=20;
    function inner(){
        var z=30;
        console.log(x);
        console.log(y);
        console.log(z);
    }
    inner();

}
outer();


