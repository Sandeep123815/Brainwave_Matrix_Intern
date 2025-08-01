const taskList = document.getElementById('task-list');
const addTaskBtn = document.getElementById('add-task');
const taskInput = document.getElementById('task-text');
const dateHeading = document.getElementById('date-heading');

const urlParams = new URLSearchParams(window.location.search);
const selectedDate = urlParams.get('date');

let editingIndex = null;

if (!selectedDate) {
  window.location.href = 'index.html';
}

dateHeading.textContent = `Tasks for ${formatDate(selectedDate)}`;

addTaskBtn.addEventListener('click', () => {
  const task = taskInput.value.trim();
  if (!task) {
    showToast('Task cannot be empty', 'error');
    return;
  }

  let tasks = JSON.parse(localStorage.getItem(selectedDate)) || [];

  if (editingIndex !== null) {
    tasks[editingIndex] = task;
    showToast('Task updated', 'success');
    editingIndex = null;
    addTaskBtn.textContent = 'Add Task';
  } else {
    tasks.push(task);
    showToast('Task added', 'success');
  }

  localStorage.setItem(selectedDate, JSON.stringify(tasks));
  taskInput.value = '';
  loadTasks();
});

function loadTasks() {
  taskList.innerHTML = '';
  const tasks = JSON.parse(localStorage.getItem(selectedDate)) || [];

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item';

    const span = document.createElement('span');
    span.textContent = task;

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => {
      taskInput.value = task;
      editingIndex = index;
      addTaskBtn.textContent = 'Update Task';
      showToast('Editing task...', 'info');
    };

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => {
      tasks.splice(index, 1);
      localStorage.setItem(selectedDate, JSON.stringify(tasks));
      showToast('Task deleted', 'success');
      loadTasks();
    };

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

loadTasks();

function showToast(message, type = 'info') {
  const toastContainer = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
