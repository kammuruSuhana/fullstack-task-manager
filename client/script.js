let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem(
    'tasks',
    JSON.stringify(tasks)
  );
}

function addTask() {

  const title =
    document.getElementById('title').value;

  const description =
    document.getElementById('description').value;

  const dueDate =
    document.getElementById('dueDate').value;

  if (title === '') {
    alert('Please enter task title');
    return;
  }

  const task = {
    id: Date.now(),
    title,
    description,
    dueDate,
    status: 'Pending'
  };

  tasks.push(task);

  saveTasks();

  loadTasks();

  document.getElementById('title').value = '';
  document.getElementById('description').value = '';
  document.getElementById('dueDate').value = '';
}

function loadTasks(filteredTasks = tasks) {

  const taskList =
    document.getElementById('taskList');

  taskList.innerHTML = '';

  filteredTasks.forEach(task => {

    taskList.innerHTML += `

      <div class="task">

        <h3>${task.title}</h3>

        <p>${task.description}</p>

        <p><b>Due Date:</b> ${task.dueDate}</p>

        <p><b>Status:</b> ${task.status}</p>

        <button
          class="delete-btn"
          onclick="deleteTask(${task.id})"
        >
          Delete
        </button>

      </div>

    `;
  });
}

function deleteTask(id) {

  tasks = tasks.filter(task =>
    task.id !== id
  );

  saveTasks();

  loadTasks();
}

function searchTasks() {

  const search =
    document.getElementById('search')
    .value
    .toLowerCase();

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search)
  );

  loadTasks(filteredTasks);
}

function toggleDarkMode() {

  document.body.classList.toggle('dark');
}

loadTasks();