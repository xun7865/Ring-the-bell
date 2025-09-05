document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');
    const prioritySelect = document.getElementById('priority-select');
    const incompleteTasks = document.getElementById('incomplete-tasks');
    const completedTasks = document.getElementById('completed-tasks');
    const taskContainer = document.getElementById('task-container');

    // Set default date to today
    dateInput.valueAsDate = new Date();

    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addTodo();
    });

    function addTodo() {
        const taskText = todoInput.value.trim();
        const priority = prioritySelect.value;
        const dueDate = dateInput.value;

        if (taskText === '' || dueDate === '') return;

        const li = document.createElement('li');
        li.className = `list-group-item priority-${priority}`;

        const taskContent = document.createElement('div');
        taskContent.className = 'task-content';

        const taskTextSpan = document.createElement('span');
        taskTextSpan.className = 'task-text';
        taskTextSpan.textContent = taskText;

        const dueDateSpan = document.createElement('span');
        dueDateSpan.className = 'due-date';
        dueDateSpan.textContent = `截止日期: ${dueDate}`;

        taskContent.appendChild(taskTextSpan);
        taskContent.appendChild(dueDateSpan);

        const priorityBadge = document.createElement('span');
        priorityBadge.className = `badge bg-${getPriorityClass(priority)} me-3`;
        priorityBadge.textContent = getPriorityText(priority);

        const btnGroup = document.createElement('div');
        btnGroup.className = 'btn-group';

        const completeButton = document.createElement('button');
        completeButton.className = 'btn btn-success btn-sm complete-btn';
        completeButton.textContent = '完成';

        const deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-danger btn-sm delete-btn';
        deleteButton.textContent = '刪除';
        
        li.appendChild(taskContent);
        li.appendChild(priorityBadge);

        btnGroup.appendChild(completeButton);
        btnGroup.appendChild(deleteButton);
        li.appendChild(btnGroup);

        incompleteTasks.appendChild(li);
        todoInput.value = '';
        dateInput.valueAsDate = new Date();
    }

    taskContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const li = e.target.closest('.list-group-item');
            li.remove();
        }

        if (e.target.classList.contains('complete-btn')) {
            const li = e.target.closest('.list-group-item');
            markAsComplete(li);
        }
    });

    function markAsComplete(li) {
        // Move to completed list
        completedTasks.appendChild(li);

        // Add completed class for styling
        li.querySelector('.task-text').classList.add('completed');

        // Add completion date
        const completionDateSpan = document.createElement('span');
        completionDateSpan.className = 'completion-date';
        const now = new Date();
        completionDateSpan.textContent = `完成於: ${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        li.querySelector('.task-content').appendChild(completionDateSpan);

        // Remove due date
        const dueDateSpan = li.querySelector('.due-date');
        if(dueDateSpan) {
            dueDateSpan.remove();
        }

        // Remove complete button
        const completeButton = li.querySelector('.complete-btn');
        if (completeButton) {
            completeButton.remove();
        }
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