document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const prioritySelect = document.getElementById('priority-select');
    const todoList = document.getElementById('todo-list');

    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addTodo();
    });

    function addTodo() {
        const taskText = todoInput.value.trim();
        const priority = prioritySelect.value;

        if (taskText === '') return;

        const li = document.createElement('li');
        li.className = `list-group-item priority-${priority}`;

        const taskContent = document.createElement('span');
        taskContent.className = 'task-content';
        taskContent.textContent = taskText;

        const priorityBadge = document.createElement('span');
        priorityBadge.className = `badge bg-${getPriorityClass(priority)} me-3`;
        priorityBadge.textContent = getPriorityText(priority);

        const btnGroup = document.createElement('div');
        btnGroup.className = 'btn-group';

        const completeButton = document.createElement('button');
        completeButton.className = 'btn btn-success btn-sm';
        completeButton.textContent = '完成';
        completeButton.addEventListener('click', () => {
            taskContent.classList.toggle('completed');
        });

        const deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-danger btn-sm';
        deleteButton.textContent = '刪除';
        deleteButton.addEventListener('click', () => {
            todoList.removeChild(li);
        });
        
        li.appendChild(taskContent);
        li.appendChild(priorityBadge);

        btnGroup.appendChild(completeButton);
        btnGroup.appendChild(deleteButton);
        li.appendChild(btnGroup);

        todoList.appendChild(li);
        todoInput.value = '';
    }

    function getPriorityClass(priority) {
        switch (priority) {
            case 'high': return 'danger';
            case 'medium': return 'warning';
            case 'low': return 'success';
            default: return 'secondary';
        }
    }

    function getPriorityText(priority) {
        switch (priority) {
            case 'high': return '高';
            case 'medium': return '中';
            case 'low': return '低';
            default: return '未知';
        }
    }
});
