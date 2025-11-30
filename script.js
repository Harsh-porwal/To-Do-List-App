const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const clearBtn = document.getElementById('clear-btn');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveToLocalStorage() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = '';

    todos.forEach(todo => {
        const li = document.createElement('li');
        if (todo.completed) li.classList.add('completed');

        li.innerHTML = `
                    <span class="task-text" onclick="toggleComplete(${todo.id})">${todo.text}</span>
                    <div class="actions">
                        <button class="btn-action btn-check" onclick="toggleComplete(${todo.id})">✅</button>
                        <button class="btn-action btn-delete" onclick="deleteTodo(${todo.id})">❌</button>
                    </div>
                `;
        todoList.appendChild(li);
    });


    if (todos.length > 0) {
        clearBtn.style.display = 'block';
    } else {
        clearBtn.style.display = 'none';
    }
}

function addTodo() {
    const text = todoInput.value.trim();
    if (text === '') {
        alert("Please enter a task!");
        return;
    }
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    todos.push(newTodo);
    saveToLocalStorage();
    renderTodos();
    todoInput.value = '';
    todoInput.focus();
}

window.deleteTodo = function (id) {
    todos = todos.filter(todo => todo.id !== id);
    saveToLocalStorage();
    renderTodos();
}

window.toggleComplete = function (id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });
    saveToLocalStorage();
    renderTodos();
}


clearBtn.addEventListener('click', () => {

    const isConfirmed = confirm("Are you sure you want to delete ALL tasks? This cannot be undone.");

    if (isConfirmed) {
        todos = [];
        saveToLocalStorage();
        renderTodos();
    }
});

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') addTodo();
});

renderTodos();
