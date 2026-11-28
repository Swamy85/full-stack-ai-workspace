const numbers=[1,2,3,4,5];
const even=numbers.filter(x=>x>0);
console.log(even);


const names = ["Swamy", "Rahul", "Ravi", "Suresh"];
const length=names.filter(x=>x.length>4);
console.log(length);
//startsWith(starting letter), includes(strings containing a word) etc 


//filtering objects
const students = [
    { name: "Swamy", marks: 85 },
    { name: "Rahul", marks: 35 },
    { name: "Ravi", marks: 70 },
    { name: "Arun", marks: 25 }
];
const passedStudents = students.filter(
    student => student.marks >= 40
);

console.log(passedStudents);



const products = [
    { name: "iPhone", category: "mobile", price: 70000 },
    { name: "Dell Laptop", category: "laptop", price: 60000 },
    { name: "Samsung", category: "mobile", price: 30000 }
];
const mobile=products.filter(x=>x.category==="mobile");
console.log(mobile);