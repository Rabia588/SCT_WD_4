let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");
let taskTime = document.getElementById("taskTime");

function addTask() {
  let text = taskInput.value.trim();
  let time = taskTime.value;

  if (text === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push({
    text: text,
    time: time,
    completed: false
  });

  saveAndRender();
  taskInput.value = "";
  taskTime.value = "";
}

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    /* LEFT SIDE (checkbox + text) */
    let leftDiv = document.createElement("div");
    leftDiv.className = "task-left";

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.onclick = () => toggleComplete(index);

    let textDiv = document.createElement("div");
    textDiv.className = "task-text";

    let taskText = document.createElement("span");
    taskText.innerText = task.text;
    if (task.completed) taskText.classList.add("completed");

    let timeText = document.createElement("small");
    timeText.innerText = task.time || "";

    textDiv.appendChild(taskText);
    textDiv.appendChild(timeText);

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(textDiv);

    /* RIGHT SIDE (buttons) */
    let actionDiv = document.createElement("div");
    actionDiv.className = "action-buttons";

    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.onclick = () => editTask(index);

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = () => deleteTask(index);

    actionDiv.appendChild(editBtn);
    actionDiv.appendChild(deleteBtn);

    li.appendChild(leftDiv);
    li.appendChild(actionDiv);

    taskList.appendChild(li);
  });
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveAndRender();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndRender();
}

function editTask(index) {
  let newText = prompt("Edit task", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    saveAndRender();
  }
}

/* Initial render on page load */
renderTasks();


