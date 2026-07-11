export default class UI {

    constructor() {

        this.taskList = document.getElementById("taskList");

        this.total = document.getElementById("totalTasks");

        this.completed = document.getElementById("completedTasks");

        this.pending = document.getElementById("pendingTasks");

    }

    render(tasks) {

        this.taskList.innerHTML = "";

        tasks.forEach(task => {

            this.taskList.innerHTML += `

<div class="task-card fade-in">

<div class="task-left">

<h3 class="task-title">

${task.title}

</h3>

<p class="task-desc">

${task.description}

</p>

<div class="task-meta">

<span class="badge ${task.priority.toLowerCase()}">

${task.priority}

</span>

<span class="badge ${task.category.toLowerCase()}">

${task.category}

</span>

<span class="badge ${task.completed ? "completed" : "pending"}">

${task.completed ? "Completed" : "Pending"}

</span>

</div>

<br>

<small>

📅 ${task.dueDate}

</small>

</div>

<div class="task-actions">

<button

class="icon-btn done"

data-action="toggle"

data-id="${task.id}">

<i class="fa-solid fa-check"></i>

</button>

<button

class="icon-btn edit"

data-action="edit"

data-id="${task.id}">

<i class="fa-solid fa-pen"></i>

</button>

<button

class="icon-btn copy"

data-action="copy"

data-id="${task.id}">

<i class="fa-solid fa-copy"></i>

</button>

<button

class="icon-btn delete"

data-action="delete"

data-id="${task.id}">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</div>

`;

        });

    }

    updateStatistics(stats) {

        this.total.innerText = stats.total;

        this.completed.innerText = stats.completed;

        this.pending.innerText = stats.pending;

    }

    clearForm() {

        document.getElementById("taskInput").value = "";

        document.getElementById("taskDescription").value = "";

        document.getElementById("priority").selectedIndex = 0;

        document.getElementById("taskType").selectedIndex = 0;

        document.getElementById("dueDate").value = "";

    }

}