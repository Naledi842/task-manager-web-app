const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const dateElement = document.getElementById('date');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const today = new Date();
dateElement.textContent = today.toDateString();

addBtn.addEventListener('click', addTask);

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return;

  tasks.push({ text, completed: false });
  taskInput.value = '';
  saveAndRender();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.classList.add('checkbox');
    checkbox.addEventListener('change', () => toggleTask(index));

    const span = document.createElement('span');
    span.textContent = task.text;
    span.classList.add('task-text');

    li.appendChild(checkbox);
    li.appendChild(span);
    taskList.appendChild(li);
  });
}

renderTasks();
