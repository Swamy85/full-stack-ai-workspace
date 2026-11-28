const user = {
    name: "Swamy",
    age: 22,
    city: "Hyderabad"
};

const keys = Object.keys(user);
const values = Object.values(user);
const entries = Object.entries(user);

console.log("Keys:", keys);
console.log("Values:", values);
console.log("Entries:", entries);


for (const [key, value] of Object.entries(user)) {
    console.log(key, value);
}

Object.keys(user).forEach(key => {
    console.log(user[key]);
});