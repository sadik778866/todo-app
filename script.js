let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) {
      li.classList.add("completed");
    }

    li.onclick = function () {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.onclick = function () {
      tasks.splice(index, 1);
      saveTasks();
    };

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");

  if (input.value === "") return;

  tasks.push({ text: input.value, completed: false });
  input.value = "";
  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Load tasks when page opens
renderTasks();
document.getElementById("taskInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});