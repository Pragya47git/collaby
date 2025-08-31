document.getElementById("addTaskBtn").addEventListener("click", addTask);

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskDate = document.getElementById("taskDate");
  const taskCategory = document.getElementById("taskCategory");
  const taskList = document.getElementById("taskList");

  if (taskInput.value === "" || taskDate.value === "") {
    alert("Please enter task and date!");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.className = "task-item";

  li.innerHTML = `
    <div>
      <span>${taskInput.value} (${taskCategory.value})</span>
      <div class="task-date">${taskDate.value}</div>
    </div>
    <button class="delete-btn">Delete</button>
  `;

  // Delete functionality
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
  });

  taskList.appendChild(li);

  // Clear inputs
  taskInput.value = "";
  taskDate.value = "";
  taskCategory.value = "Work";
}
