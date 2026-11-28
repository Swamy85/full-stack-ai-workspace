const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const success = document.getElementById("success");

// Handle form submission
form.addEventListener("submit", (event) => {

    // Stop normal browser form submission
    event.preventDefault();

    // Clear previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    success.textContent = "";

    // Read and clean input values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    let isValid = true;

    // Validate name
    if (name === "") {
        nameError.textContent = "Name is required";
        isValid = false;
    } 
    else if (name.length < 3) {
        nameError.textContent = "Name must contain at least 3 characters";
        isValid = false;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    } 
    else if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email";
        isValid = false;
    }

    // Validate password
    if (password === "") {
        passwordError.textContent = "Password is required";
        isValid = false;
    } 
    else if (password.length < 8) {
        passwordError.textContent =
            "Password must contain at least 8 characters";

        isValid = false;
    }

    // If everything is valid
    if (isValid) {

        console.log("Name:", name);
        console.log("Email:", email);

        success.textContent = "Registration successful!";

        // In a real MERN application,
        // this is where we would send the data to an API.
    }
});