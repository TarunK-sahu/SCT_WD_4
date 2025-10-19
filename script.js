function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskTime = document.getElementById("taskTime");
  const taskList = document.getElementById("taskList");

  const taskText = taskInput.value.trim();
  const taskDateTime = taskTime.value;

  if (!taskText) {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  const taskDetails = document.createElement("div");
  taskDetails.className = "task-details";
  taskDetails.innerHTML = `<strong>${taskText}</strong><div class="task-time">${taskDateTime ? "🕒 " + new Date(taskDateTime).toLocaleString() : ""}</div>`;

  const controls = document.createElement("div");
  controls.className = "task-controls";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✓";
  completeBtn.onclick = () => {
    li.classList.toggle("completed");
  };

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.onclick = () => {
    const newTask = prompt("Edit task:", taskText);
    if (newTask) {
      taskDetails.innerHTML = `<strong>${newTask}</strong><div class="task-time">${taskDateTime ? "🕒 " + new Date(taskDateTime).toLocaleString() : ""}</div>`;
    }
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.onclick = () => {
    taskList.removeChild(li);
  };

  controls.appendChild(completeBtn);
  controls.appendChild(editBtn);
  controls.appendChild(deleteBtn);

  li.appendChild(taskDetails);
  li.appendChild(controls);
  taskList.appendChild(li);

  taskInput.value = "";
  taskTime.value = "";
}
