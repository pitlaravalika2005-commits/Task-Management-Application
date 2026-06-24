```javascript
const taskForm = document.getElementById("taskForm");
const tasksContainer = document.getElementById("tasks");

// Load tasks when page opens
document.addEventListener("DOMContentLoaded", loadTasks);

// Add Task
taskForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    const task = {
        id: Date.now(),
        title,
        description,
        priority,
        dueDate
    };

    saveTask(task);

    displayTask(task);

    taskForm.reset();
});

// Save Task
function saveTask(task){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

// Load Tasks
function loadTasks(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        displayTask(task);
    });
}

// Display Task
function displayTask(task){

    const taskCard = document.createElement("div");

    taskCard.classList.add("task-card");

    taskCard.innerHTML = `
        <h3>${task.title}</h3>

        <p><strong>Description:</strong>
        ${task.description}</p>

        <p><strong>Priority:</strong>
        ${task.priority}</p>

        <p><strong>Due Date:</strong>
        ${task.dueDate}</p>

        <div class="task-actions">

            <button
            class="delete-btn"
            onclick="deleteTask(${task.id})">
            Delete
            </button>

        </div>
    `;

    tasksContainer.appendChild(taskCard);
}

// Delete Task
function deleteTask(id){

    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(task =>
        task.id !== id
    );

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    location.reload();
}
```
