const messageButton = document.getElementById("messageButton");
const message = document.getElementById("message");

messageButton.addEventListener("click", () => {
    message.textContent = "Great! You're learning Git and GitHub.";
});