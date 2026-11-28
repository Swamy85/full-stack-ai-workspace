const user={
    name:"Swamy",
    age:22,
    gender:"Male"
};
user.id=1;
user.city="Hyderabad";
console.log(user);


//Accessing properties--Dot Notation

console.log(user.name);

//Bracket Notation
console.log(user["age"]);

//Adding properties
user["mobile"]=9876543210;
console.log(user);

//delete
delete user.mobile;
console.log(user);

//hasOwnProperty
console.log(user.hasOwnProperty("name"));
console.log(user.hasOwnProperty("salary"));


//undefined
console.log(user.salary);

//arrays
user.skills=["Java","React","Node"];
console.log(user.skills[0]);


//other objects
user.address={
    vill:"Suddal",
    mdl:"Chennur",
    dist:"MNCL",
};
console.log(user);
console.log(user.address);
console.log(user.address.vill);


//boolean
user.isActive=true;
console.log(user.isActive);


//null
user.img=null;
console.log(user.img);

//nested obj
//obj destructuring
//Object destructuring extracts object properties into variables.
const{name,age,city}=user;
console.log(city);


//destructuring example
const product={
    id:101,
    item:"Laptop",
    price:60000,
    cat:{
        model:"Electronics"
    }
};
const {id,item,price,cat:{model}}=product;
console.log(model);


//spread and rest objects
//---(...)---spread or rest syntax
//spread->expand/unpack values
const user1={
    ...user
};


console.log(user1);
//console.log(user2);




//rest->collect/gather remaining values



//object method
//normal function

function greet(){
    console.log("Hello");
}
//function inside an object
const hello={
    fname:"Swamy",
    greet:function(){
        console.log("Hello");
    }
};
hello.greet();


//method shorthand
const hello1={
    name1:"Swamy1",
    age1:23,
    city:"HYD",
    fname:"Kotari",
    lname:"Swamy",
    greet1(){
        console.log(this.fname+" "+this.lname);
        console.log("Hello1"+" "+this.age1);
        console.log(this.name1);
    },
    birthday(){
        this.age1++;
    }
}
//const fullname=hello1.greet1();
hello1.greet1();
hello1.birthday();
console.log(hello1.age1);
//console.log(fullname);


//method with parameters
const calc={
    add(a,b){
        return a+b;
    }
};
console.log(calc.add(10,20));


//bank account example
const account={
    owner:"abc",
    balance:10000,
    fname2:"swamy",
    lname2:"kotari",
    role:"developer",
    deposit(amnt){
        this.balance+=amnt;
    },
    withdraw(amnt){
        this.balance-=amnt;
    },
    getBalance(){
        return this.balance;
    },
    getProfile(){
        return `${this.fname2}-${this.role}`;
    }
}
console.log(account.getProfile());
account.deposit(5000);
console.log(account.getBalance());
account.withdraw(7500);
console.log(account.getBalance());

