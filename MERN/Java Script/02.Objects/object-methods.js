const user = {
    name: "Swamy",
    age: 22,

    birthday() {
        console.log("Before:", this.age);

        this.age++;

        console.log("After:", this.age);
    }
};

console.log("Starting...");
user.birthday();
console.log("Final age:", user.age);