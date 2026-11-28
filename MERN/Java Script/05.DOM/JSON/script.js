const user={
    username:"Swamy",
    age:22
}
console.log(user);
const jsondata=JSON.stringify(user);
console.log(jsondata);


const jsonparse='{"username":"Swamy","age":22}';
const parseuser=JSON.parse(jsonparse);
console.log(parseuser);
console.log(parseuser.username);





const jsonresponse=`[
{"id":1,
"name":"Swamy",
"role":"dev",
"skills":["Java","C","Python"]
},
{"id": 2,
        "name": "Rahul",
        "role": "Tester",
        "skills": ["Java", "SQL"]
}
]`

const users=JSON.parse(jsonresponse);
console.log(users[0].name);
console.log(users[0].skills[0]);
users.forEach((user)=>{
    console.log(`${user.name}-${user.role}`);
})
const jsonData=JSON.stringify(users);
console.log(jsonData);
