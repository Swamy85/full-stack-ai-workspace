const taskList = document.getElementById("taskList");
const addTask = document.getElementById("addTask");

// Event delegation:
// One listener handles all current and future <li> elements.
taskList.addEventListener("click", (event) => {

    // Make sure the clicked element is an <li>
    if (event.target.tagName === "LI") {

        console.log("Selected task:", event.target.textContent);

        // Mark task as completed
        event.target.style.textDecoration = "line-through";
    }
});

// Add a new task dynamically
addTask.addEventListener("click", () => {

    const newTask = document.createElement("li");

    newTask.textContent = "Learn Node.js";

    taskList.appendChild(newTask);
});