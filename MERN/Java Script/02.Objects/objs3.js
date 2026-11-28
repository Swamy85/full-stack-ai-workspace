//Object.kets()-----returns an array of keys
const user={
    name:"Swamy",
    age:22,
    city:"Hyderabad"
}
//console.log(Object.keys(user));
//console.log(Object.values(user));
console.log(Object.entries(user));

Object.entries(user).forEach(([key,value])=>{
    console.log(`${key}:${value}`);
});