// Info date
const dateNumber = document.getElementById('dateNumber');
const dateText = document.getElementById('dateText');
const dateMonth = document.getElementById('dateMonth');
const dateYear = document.getElementById('dateYear');

// Tasks Container
const tasksContainer = document.getElementById('tasksContainer');

const setDate = () => {
  const date = new Date();
  dateNumber.textContent = date.toLocaleString('es', { day: 'numeric' });
  dateText.textContent  = date.toLocaleString('es', { weekday: 'long' });
  dateMonth.textContent = date.toLocaleString('es', { month: 'short' });
  dateYear.textContent  = date.toLocaleString('es', { year: 'numeric' });
};

const createDeleteButton = (taskEl) => {
  const btn = document.createElement('button');
  btn.className = 'delete-btn';
  btn.type = 'button';
  btn.title = 'Eliminar tarea';
  btn.setAttribute('aria-label', 'Eliminar tarea');
  btn.textContent = '×';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    taskEl.remove();
  });

  return btn;
};

const buildTaskElement = (text) => {
  const task = document.createElement('div');
  task.classList.add('task', 'roundBorder');
  task.tabIndex = 0; 
  task.addEventListener('click', changeTaskState);

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  const delBtn = createDeleteButton(task);
  task.append(span, delBtn);

  task.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (key === 'delete' || key === 'backspace') {
      e.preventDefault();
      delBtn.click();
    } else if (key === 'enter' || key === ' ') {
      e.preventDefault();
      task.classList.toggle('done');
    }
  });

  return task;
};

const addNewTask = (event) => {
  event.preventDefault();
  const { value } = event.target.taskText;
  if (!value) return;

  const task = buildTaskElement(value);
  tasksContainer.prepend(task);
  event.target.reset();
};

const changeTaskState = (event) => {
  event.currentTarget.classList.toggle('done');
};

const order = () => {
  const done = [];
  const toDo = [];
  tasksContainer.childNodes.forEach((el) => {
    if (!(el instanceof Element)) return;
    el.classList.contains('done') ? done.push(el) : toDo.push(el);
  });
  return [...toDo, ...done];
};

const renderOrderedTasks = () => {
  order().forEach((el) => tasksContainer.appendChild(el));
};

const enhanceExistingTasks = () => {
  const existing = tasksContainer.querySelectorAll('.task');
  existing.forEach((task) => {
    if (!task.querySelector('.delete-btn')) {
      if (!task.querySelector('.task-text')) {
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.textContent.trim();
        task.textContent = '';
        task.appendChild(span);
      }
      task.appendChild(createDeleteButton(task));
      task.tabIndex = 0;
      if (!task._clickBound) {
        task.addEventListener('click', changeTaskState);
        task._clickBound = true;
      }
    }
  });
};

setDate();
enhanceExistingTasks();
