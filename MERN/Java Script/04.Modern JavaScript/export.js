// ES modules alllow you ot split JavaScript code into multiple files and share functions variables and classes between them. This is done using the `export` and `import` statements.
// With modules

/*  project/
├── app.js
├── math.js
└── user.js
*/


// export function add(a,b){
//     return a+b;
// }

// //default export
// export default function sub(a,b){
//     return a-b;
// }

function add(a,b){
    return a+b;
}

function sub(a,b){
    return a-b;
}

//export const appName="My App";
 export {add,sub};
