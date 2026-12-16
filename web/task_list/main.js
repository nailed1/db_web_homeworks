const EDIT_ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M13.5 3.5l3 3L7 16l-4 1 1-4 9.5-9.5z"/></svg>';
const DELETE_ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10"/></svg>';
const BOLT_ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11.5 1.5L4 11.5h4.5L7 18.5l7.5-10H10l1.5-7z"/></svg>';

const INITIAL_TASKS = [
    { title: 'Задача 1', done: false, high: true },
    { title: 'Задача 2', done: true, high: true },
    { title: 'Задача 4', done: false, high: false },
    { title: 'Задача 8', done: true, high: false },
    { title: 'Задача 9', done: true, high: false },
    { title: 'Задача 10', done: false, high: true },
    { title: 'Задача 11', done: false, high: true },
    { title: 'Задача 12', done: false, high: false },
    { title: 'Задача 13', done: true, high: false },
    { title: 'Задача 14', done: false, high: true },
    { title: 'Задача 15', done: false, high: false },
    { title: 'Задача 16', done: true, high: false },
    { title: 'Задача 17', done: false, high: false },
    { title: 'Задача 18', done: false, high: true },
    { title: 'Задача 19', done: false, high: false },
    { title: 'Задача 20', done: true, high: false },
    { title: 'Задача 21', done: false, high: false },
    { title: 'Задача 22', done: false, high: true },
    { title: 'Задача 23', done: false, high: false },
    { title: 'Задача 24', done: true, high: false },
    { title: 'Задача 25', done: false, high: false },
    { title: 'Задача 26', done: false, high: true },
    { title: 'Задача 27', done: false, high: false },
    { title: 'Задача 28', done: true, high: false }
];

const taskList = document.getElementById('task-list');
const card = document.getElementById('task-card');
const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const priorityInput = document.getElementById('task-priority');
const addButton = document.getElementById('add-task');
const cancelButton = document.getElementById('cancel-task');

let editingTask = null;

function createTaskElement(task) {
    const item = document.createElement('li');
    item.className = 'task';
    item.dataset.priority = task.high ? 'high' : 'normal';
    if (task.done) item.classList.add('task--done');

    const checkLabel = document.createElement('label');
    checkLabel.className = 'task__check';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task__checkbox';
    checkbox.checked = task.done;
    checkbox.setAttribute('aria-label', 'Выполнено: ' + task.title);

    const checkBox = document.createElement('span');
    checkBox.className = 'check-box';
    checkLabel.append(checkbox, checkBox);

    const priority = document.createElement('span');
    priority.className = 'task__priority';
    priority.innerHTML = BOLT_ICON;
    priority.hidden = !task.high;

    const title = document.createElement('span');
    title.className = 'task__title';
    title.textContent = task.title;

    const actions = document.createElement('div');
    actions.className = 'task__actions';

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.className = 'icon-btn edit-task';
    editButton.setAttribute('aria-label', 'Редактировать задачу');
    editButton.innerHTML = EDIT_ICON;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'icon-btn delete-task';
    deleteButton.setAttribute('aria-label', 'Удалить задачу');
    deleteButton.innerHTML = DELETE_ICON;

    actions.append(editButton, deleteButton);
    item.append(checkLabel, priority, title, actions);

    return item;
}

function openCard(task = null) {
    editingTask = task;
    form.reset();

    if (task) {
        titleInput.value = task.querySelector('.task__title').textContent;
        priorityInput.checked = task.dataset.priority === 'high';
    }

    card.hidden = false;
    titleInput.focus({ preventScroll: true });
}

function closeCard() {
    editingTask = null;
    card.hidden = true;
    form.reset();
}

addButton.addEventListener('click', () => openCard());
cancelButton.addEventListener('click', closeCard);

taskList.addEventListener('change', (event) => {
    const checkbox = event.target.closest('.task__checkbox');

    if (!checkbox) {
        return;
    }

    checkbox.closest('.task').classList.toggle('task--done', checkbox.checked);
});

taskList.addEventListener('click', (event) => {
    const editButton = event.target.closest('.edit-task');

    if (editButton) {
        openCard(editButton.closest('.task'));
        return;
    }

    const deleteButton = event.target.closest('.delete-task');

    if (!deleteButton) {
        return;
    }

    const task = deleteButton.closest('.task');

    if (task === editingTask) {
        closeCard();
    }

    task.remove();
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();

    if (!title) {
        titleInput.focus();
        return;
    }

    const high = priorityInput.checked;

    if (editingTask) {
        editingTask.querySelector('.task__title').textContent = title;
        editingTask.dataset.priority = high ? 'high' : 'normal';
        editingTask.querySelector('.task__priority').hidden = !high;
    } else {
        taskList.append(createTaskElement({ title, done: false, high }));
    }

    closeCard();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !card.hidden) {
        closeCard();
    }
});

INITIAL_TASKS.forEach((task) => taskList.append(createTaskElement(task)));
