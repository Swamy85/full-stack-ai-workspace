//Template literals
//They are especially useful when building dynamic UI, API messages, URLs, and React components.

//Template literals use backticks:

const fname="Swamy";
const age=22;
const msg=`Hello ${fname}`;
console.log(msg);

console.log(`My name is ${fname} and I am ${age} years old.`)


//calling functions

function getName(){
    return "Kotari";
}
console.log(`My full name is
${getName()} ${fname} `)



//code execution and debugging
const lname="Vinny";
const price=5000;
const quantity=2;
const total=price*quantity;
console.log(`Cutomer: ${lname}`);
console.log(`Total: ${total}`);
