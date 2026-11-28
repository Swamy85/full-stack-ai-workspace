//optional chaining use ---(?.)
//else --- typeError
//output ---- undefined


const user={
    name:"Swamy",
    profile:{
        email:"swamy@gmail.com",
        address:{
            city:"Hyderabad"
        }
    }
}

const name=user?.name;
const email=user?.profile?.email;
const city=user?.profile?.address?.city;
const country=user.profile?.address?.country;

console.log(name);
console.log(email);
console.log(city);
console.log(country);



