document.addEventListener('DOMContentLoaded', () => {
    // --- COMMON --- //
    const today = new Date().toISOString().split('T')[0];

    // --- TODO --- //
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');
    const prioritySelect = document.getElementById('priority-select');
    const incompleteTasks = document.getElementById('incomplete-tasks');
    const completedTasks = document.getElementById('completed-tasks');
    const taskContainer = document.getElementById('task-container');
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // --- HABITS --- //
    const habitForm = document.getElementById('habit-form');
    const habitInput = document.getElementById('habit-input');
    const habitList = document.getElementById('habit-list');
    const historyModal = new bootstrap.Modal(document.getElementById('historyModal'));
    const historyModalLabel = document.getElementById('historyModalLabel');
    const historyModalBody = document.getElementById('historyModalBody');
    let habits = JSON.parse(localStorage.getItem('habits')) || [];

    // --- INITIAL RENDER --- //
    dateInput.value = today;
    renderTodos();
    renderHabits();

    // --- TODO LOGIC --- //
    todoForm.addEventListener('submit', e => {
        e.preventDefault();
        addTodo();
        renderTodos();
    });

    function addTodo() {
        const taskText = todoInput.value.trim();
        if (taskText === '' || dateInput.value === '') return;
        const newTodo = {
            id: Date.now(),
            text: taskText,
            priority: prioritySelect.value,
            dueDate: dateInput.value,
            completed: false,
            completionDate: null
        };
        todos.push(newTodo);
        saveTodos();
        todoInput.value = '';
        dateInput.value = today;
    }

    taskContainer.addEventListener('click', e => {
        if (e.target.classList.contains('delete-btn')) {
            const id = e.target.closest('.list-group-item').dataset.id;
            todos = todos.filter(todo => todo.id != id);
            saveAndRenderTodos();
        }
    });

    taskContainer.addEventListener('change', e => {
        if (e.target.classList.contains('complete-cb')) {
            const id = e.target.closest('.list-group-item').dataset.id;
            const todo = todos.find(t => t.id == id);
            todo.completed = true;
            todo.completionDate = today;
            saveAndRenderTodos();
        }
    });

    function saveAndRenderTodos() {
        saveTodos();
        renderTodos();
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function renderTodos() {
        incompleteTasks.innerHTML = '';
        completedTasks.innerHTML = '';
        todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `list-group-item priority-${todo.priority}`;
            li.dataset.id = todo.id;

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'form-check-input complete-cb me-3';
            checkbox.checked = todo.completed;

            const priorityBadge = document.createElement('span');
            priorityBadge.className = `badge bg-${getPriorityClass(todo.priority)} me-3`;
            priorityBadge.textContent = getPriorityText(todo.priority);

            const taskContent = document.createElement('div');
            taskContent.className = 'task-content';
            const taskTextSpan = document.createElement('span');
            taskTextSpan.className = todo.completed ? 'task-text completed' : 'task-text';
            taskTextSpan.textContent = todo.text;
            taskContent.appendChild(taskTextSpan);

            if (todo.completed) {
                const completionDateSpan = document.createElement('span');
                completionDateSpan.className = 'completion-date';
                completionDateSpan.textContent = `完成於: ${todo.completionDate}`;
                taskContent.appendChild(completionDateSpan);
                checkbox.disabled = true;
            } else {
                const dueDateSpan = document.createElement('span');
                dueDateSpan.className = 'due-date';
                dueDateSpan.textContent = `截止日期: ${todo.dueDate}`;
                taskContent.appendChild(dueDateSpan);
            }

            const deleteButton = document.createElement('button');
            deleteButton.className = 'btn btn-danger btn-sm delete-btn';
            deleteButton.textContent = '刪除';

            li.appendChild(checkbox);
            li.appendChild(priorityBadge);
            li.appendChild(taskContent);
            li.appendChild(deleteButton);

            if (todo.completed) {
                completedTasks.appendChild(li);
            } else {
                incompleteTasks.appendChild(li);
            }
        });
    }

    // --- HABIT LOGIC --- //
    habitForm.addEventListener('submit', e => {
        e.preventDefault();
        const habitName = habitInput.value.trim();
        if (habitName === '') return;
        habits.push({ id: Date.now(), name: habitName, checkIns: [] });
        saveAndRenderHabits();
        habitInput.value = '';
    });

    habitList.addEventListener('click', e => {
        const habitItem = e.target.closest('.habit-item');
        if (!habitItem) return;
        const id = habitItem.dataset.id;

        if (e.target.classList.contains('check-in-btn')) {
            const habit = habits.find(h => h.id == id);
            if (!habit.checkIns.includes(today)) {
                habit.checkIns.push(today);
                saveAndRenderHabits();
            }
        }

        if (e.target.classList.contains('history-btn')) {
            const habit = habits.find(h => h.id == id);
            historyModalLabel.textContent = `"${habit.name}" 的打卡紀錄`;
            historyModalBody.innerHTML = habit.checkIns.length > 0 ?
                `<ul class="list-group">${habit.checkIns.map(date => `<li class="list-group-item">${date}</li>`).join('')}</ul>` :
                `<p>目前沒有打卡紀錄。</p>`;
            historyModal.show();
        }
    });

    function saveAndRenderHabits() {
        saveHabits();
        renderHabits();
    }

    function saveHabits() {
        localStorage.setItem('habits', JSON.stringify(habits));
    }

    function renderHabits() {
        habitList.innerHTML = '';
        habits.forEach(habit => {
            const div = document.createElement('div');
            div.className = 'habit-item';
            div.dataset.id = habit.id;

            const nameSpan = document.createElement('span');
            nameSpan.className = 'habit-name';
            nameSpan.textContent = habit.name;

            const controlsDiv = document.createElement('div');
            controlsDiv.className = 'habit-controls';

            const daysSpan = document.createElement('span');
            daysSpan.className = 'badge bg-secondary';
            daysSpan.textContent = `累計 ${habit.checkIns.length} 天`;

            const checkInBtn = document.createElement('button');
            checkInBtn.className = 'btn btn-primary check-in-btn';
            checkInBtn.textContent = '今天打卡';
            if (habit.checkIns.includes(today)) {
                checkInBtn.disabled = true;
                checkInBtn.textContent = '今日已打卡';
            }

            const historyBtn = document.createElement('button');
            historyBtn.className = 'btn btn-info history-btn';
            historyBtn.textContent = '查看紀錄';

            controlsDiv.appendChild(daysSpan);
            controlsDiv.appendChild(checkInBtn);
            controlsDiv.appendChild(historyBtn);

            div.appendChild(nameSpan);
            div.appendChild(controlsDiv);
            habitList.appendChild(div);
        });
    }

    // --- UTILITY --- //
    function getPriorityClass(priority) {
        return { high: 'danger', medium: 'warning', low: 'success' }[priority] || 'secondary';
    }

    function getPriorityText(priority) {
        return { high: '高', medium: '中', low: '低' }[priority] || '未知';
    }
});
