const numbers=[100,90,50,80,70,60,10,20,30,40];
const total=numbers.reduce((sum,num)=>sum+num,0);
console.log(total);



//find()---- return the first satisfying element and sto searching

const res=numbers.find(x=>x>20);
console.log(res);
//findIndex

const found=numbers.findIndex(x=>x>30);
console.log(found);


//some
const result=numbers.some(x=>x>20);
console.log(result);
//every

const every=numbers.every(x=>x>=10);
console.log(every);

//sort
numbers.sort((a,b)=>b-a);
console.log(numbers);



//sort and reverse
const names = ["Swamy", "Arun", "Kiran", "Bharath"];

names.sort();
names.reverse();

console.log(names);

//toSorted()---it does not mutate the original array

//toReversed()----doesn't modify the original array

//slice()      → COPY
//splice()     → CHANGE
//toSpliced()  → CHANGE without mutation

const slice=names.slice(1,3);
console.log(slice);

numbers.splice(2,2);
console.log(numbers);

//includes search for a value does it contains a value in it
const value=numbers.includes(30);
console.log(value);
//at ,lastIndexOf,indexOf,