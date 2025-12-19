// Get elements
const taskInput = document.getElementById('taskInput');
const categorySelect = document.getElementById('categorySelect');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskContainer = document.getElementById('taskContainer');

// Load tasks from localStorage or start empty
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Render tasks grouped by category
function renderTasks() {
  taskContainer.innerHTML = '';

  // Group tasks by category
  const categories = {};
  tasks.forEach(task => {
    if (!categories[task.category]) {
      categories[task.category] = [];
    }
    categories[task.category].push(task);
  });

  // For each category, create a section
  for (const category in categories) {
    const categoryDiv = document.createElement('div');
    categoryDiv.classList.add('categories');

    const categoryTitle = document.createElement('div');
    categoryTitle.classList.add('category-title');
    categoryTitle.textContent = category;
    categoryDiv.appendChild(categoryTitle);

    categories[category].forEach(task => {
      const taskDiv = document.createElement('div');
      taskDiv.classList.add('task');
      if (task.done) {
        taskDiv.classList.add('done');
      }

      // Task text span
      const taskText = document.createElement('span');
      taskText.textContent = task.name;
      taskText.style.flex = '1';
      taskText.style.cursor = 'pointer';

      // Toggle done on click
      taskText.addEventListener('click', () => {
        task.done = !task.done;
        saveTasks();
        renderTasks();
      });

      // Delete button
      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.classList.add('delete-btn');
      deleteBtn.addEventListener('click', () => {
        tasks = tasks.filter(t => t !== task);
        saveTasks();
        renderTasks();
      });

      taskDiv.appendChild(taskText);
      taskDiv.appendChild(deleteBtn);
      categoryDiv.appendChild(taskDiv);
    });

    taskContainer.appendChild(categoryDiv);
  }
}

// Add new task
addTaskBtn.addEventListener('click', () => {
  const taskName = taskInput.value.trim();
  const category = categorySelect.value;

  if (!taskName) {
    alert('Please enter a task.');
    return;
  }

  tasks.push({ name: taskName, category: category, done: false });
  saveTasks();
  renderTasks();

  taskInput.value = '';
  taskInput.focus();
});

// Initial render
renderTasks();
