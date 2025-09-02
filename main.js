let tasks = [];

const addTask = () => {
  const inputTask = document.querySelector("#inputTask");
  const taskName = inputTask.value.trim();
  if (taskName === "") return;

  const newTask = {
    id: Date.now(),
    name: taskName,
    done: false,
  };
  tasks.push(newTask);
    inputTask.value = "";
    renderTask();
  console.log(tasks);
};

const renderTask = () => {
  const taskList = document.querySelector(".taskList");
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    // TaskName
      const taskText = document.createElement("span");
      taskText.textContent = task.name;
    if (task.done) taskText.classList.add("completed");
    li.appendChild(taskText);
    // Divion ==>> Toggle and Button Delete
    const action = document.createElement("div");
    action.classList.add("action-list");
    // Button Toggle
    const toggleBtn = document.createElement("button");
      toggleBtn.textContent = `Toggle`;
      toggleBtn.className = "btn btn-toggle";
      toggleBtn.onclick = () => toggleTask(task.id);
    action.appendChild(toggleBtn);
    // Button Delete
    const deleteBtn = document.createElement("button");
      deleteBtn.textContent = `Delete`;
      deleteBtn.className = "btn btn-delete";
      deleteBtn.onclick = () => deleteTask(task.id);
    action.appendChild(deleteBtn);
    li.appendChild(action);
    taskList.appendChild(li);
  });
};

const toggleTask = (id) => {
    tasks = tasks.map(task => task.id === id ? { ...task, done: !task.done } : task);
    renderTask();
}

const deleteTask = (id) => {
    tasks = tasks.filter(task => task.id !== id);
    renderTask();
}

document.querySelector('#addTask').addEventListener('click', addTask);
document.querySelector('#inputTask').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
})


