//--------------
let numbers=[1,2,3,4,5];
let squares=numbers.map(x=>x*x);
console.log(squares);
//-----------------------
const students=[{name:"Swamy",marks:85},{name:"Rahul",marks:80}];
const names=students.map(students=>students.name);
const mark=students.map(students=>students.marks);
//console.log(students);
console.log(names);
console.log(mark);
// pattern is---- array.map(object=>object.property);
const res=students.map(student=>({name:student.name,passed:student.marks>=50}));
console.log(res);
// callback 
//-----(element,index,array)----receive
const fruits=["Apple","Banana","Mango"];
const result=fruits.map((fruit,index)=>{
    return `${index}:${fruit}`;
});
console.log(result);

//Q1 — Double every number
const number = [5, 10, 15, 20];
const num=number.map(x=>{return 2*x});
console.log(num);
//Q3 — Uppercase names\
const nam = ["swamy", "rahul", "ravi"];
const upper=nam.map(x=>x.toUpperCase());
console.log(upper);
//const greetings=students.map(x=>`Hello ${name}`);
//console.log(greetings);
