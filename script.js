let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

/* Save Tasks */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Display Tasks */
function renderTasks(filter = "all") {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const originalIndex = tasks.indexOf(task);

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div>
                <button onclick="toggleTask(${originalIndex})">
                    ✓
                </button>

                <button onclick="editTask(${originalIndex})">
                    Edit
                </button>

                <button onclick="deleteTask(${originalIndex})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

/* Add Task */
addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

/* Add Task by Pressing Enter */
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
});

/* Complete Task */
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();
}

/* Edit Task */
function editTask(index) {
    const updatedTask = prompt(
        "Edit your task:",
        tasks[index].text
    );

    if (updatedTask !== null && updatedTask.trim() !== "") {
        tasks[index].text = updatedTask.trim();

        saveTasks();
        renderTasks();
    }
}

/* Delete Task */
function deleteTask(index) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
        tasks.splice(index, 1);

        saveTasks();
        renderTasks();
    }
}

/* Filter Tasks */
function filterTasks(type) {
    renderTasks(type);
}

/* Initial Load */
renderTasks();