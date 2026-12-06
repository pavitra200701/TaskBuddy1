const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const priority = document.getElementById("priority");
const category = document.getElementById("category");
const taskList = document.getElementById("taskList");

const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const clearAllBtn = document.getElementById("clearAllBtn");

let tasks = [];
tasks=JSON.parse(localStorage.getItem("tasks"))||[];

// Add a new task
function addTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        name: taskName,
        priority: priority.value,
        category: category.value,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    displayTasks();
}

// Display all tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const taskDiv = document.createElement("div");
        taskDiv.className = "task";

        if (task.completed) {
            taskDiv.classList.add("completed");
        }

        const taskInfo = document.createElement("span");
        taskInfo.className = "task-info";
        taskInfo.setAttribute("data-priority",task.priority);
        taskInfo.textContent =
            `${task.name} |${task.category}`;
            taskInfo.classList.add(task.priority.toLowerCase());

        const actions = document.createElement("div");
        actions.className = "task-actions";

        // Complete / Undo button
        const completeBtn = document.createElement("button");

        completeBtn.textContent =
            task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", function() {
            task.completed = !task.completed;
            displayTasks();
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {
            tasks = tasks.filter(function(t) {
                return t.id !== task.id;
            });

            displayTasks();
        });

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        taskDiv.appendChild(taskInfo);
        taskDiv.appendChild(actions);

        taskList.appendChild(taskDiv);
    });

    updateProgress();
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

// Update progress bar
function updateProgress() {
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(function(task) {
        return task.completed;
    }).length;

    progressText.textContent =
        `${completedTasks} out of ${totalTasks} tasks completed`;

    const percentage = totalTasks === 0
        ? 0
        : (completedTasks / totalTasks) * 100;

    progressFill.style.width = percentage + "%";
}

// Clear all tasks
clearAllBtn.addEventListener("click", function() {
    if (tasks.length === 0) {
        alert("No tasks to clear!");
        return;
    }

    if (confirm("Are you sure you want to clear all tasks?")) {
        tasks = [];
        displayTasks();
    }
});

// Add button click
addTaskBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
function filterTasks(filter) {
    let filteredTasks = tasks;

    if (filter === "Pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    } 
    else if (filter === "Completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    const originalTasks = tasks;
    tasks = filteredTasks;

    displayTasks();

    tasks = originalTasks;
}
displayTasks();