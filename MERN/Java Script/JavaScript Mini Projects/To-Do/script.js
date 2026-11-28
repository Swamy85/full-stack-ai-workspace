// ===============================
// Application State
// ===============================

let tasks = [];


// ===============================
// DOM Elements
// ===============================

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");


// ===============================
// Add Task
// ===============================

function addTask() {

    // Get and clean input
    const text = taskInput.value.trim();

    // Don't allow empty tasks
    if (text === "") {
        return;
    }

    // Create task object
    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    // Add task to state
    tasks.push(task);

    // Save to localStorage
    saveTasks();

    // Clear input
    taskInput.value = "";

    // Update UI
    renderTasks();
}


// ===============================
// Render Tasks
// ===============================

function renderTasks() {

    // Clear old UI
    taskList.innerHTML = "";

    // Create UI for every task
    tasks.forEach(task => {

        const li = document.createElement("li");

        // Apply completed styling
        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span data-id="${task.id}">
                ${task.text}
            </span>

            <button data-delete-id="${task.id}">
                ❌
            </button>
        `;

        taskList.appendChild(li);
    });

    // Update statistics
    updateStats();
}


// ===============================
// Toggle Task
// ===============================

function toggleTask(id) {

    // Find selected task
    const task = tasks.find(task => task.id === id);

    if (task) {

        // Toggle completed status
        task.completed = !task.completed;

        // Save changes
        saveTasks();
    }

    // Update UI
    renderTasks();
}


// ===============================
// Delete Task
// ===============================

function deleteTask(id) {

    // Normalize IDs so deletion works consistently with stored task data
    const taskId = Number(id);

    // Remove selected task
    tasks = tasks.filter(task => task.id !== taskId);

    // Save updated array
    saveTasks();

    // Update UI
    renderTasks();
}


// ===============================
// Update Statistics
// ===============================

function updateStats() {

    // Total tasks
    totalTasks.textContent = tasks.length;

    // Completed tasks
    const completed = tasks.filter(
        task => task.completed
    ).length;

    completedTasks.textContent = completed;
}


// ===============================
// Save Tasks
// ===============================

function saveTasks() {

    // Convert JavaScript array to JSON
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


// ===============================
// Load Tasks
// ===============================

function loadTasks() {

    // Read saved data
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {

        // Convert JSON string back to array
        tasks = JSON.parse(savedTasks);
    }

    // Display saved tasks
    renderTasks();
}


// ===============================
// Event Listeners
// ===============================

// Add task button
addButton.addEventListener("click", addTask);


// Event delegation for task list
taskList.addEventListener("click", event => {

    const target = event.target;

    // Delete button clicked
    if (target.dataset.deleteId) {

        const id = Number(target.dataset.deleteId);

        deleteTask(id);

        return;
    }

    // Task clicked
    if (target.dataset.id) {

        const id = Number(target.dataset.id);

        toggleTask(id);
    }
});


// ===============================
// Start Application
// ===============================

loadTasks();