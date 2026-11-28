const profile = document.querySelector("#profile");
const name = document.querySelector("#name");
const description = document.querySelector("#description");
const link = document.querySelector("#link");

// Change text
name.textContent = "Swamy";

description.textContent = "Full Stack Developer";

// Add class
name.classList.add("active");

// Change attribute
link.setAttribute("href", "https://example.com");

// Create button
const button = document.createElement("button");

button.textContent = "View Profile";

// Add button
profile.append(button);

console.log(name);
console.log(description);
console.log(button);