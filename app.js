// ===============================
// js/app.js
// ===============================

import TaskManager from "./classes/TaskManager.js";
import UI from "./modules/ui.js";
import Storage from "./modules/storage.js";
import Validator from "./modules/validator.js";
import Logger from "./modules/logger.js";
import API from "./modules/api.js";
import debounce from "./modules/debounce.js";

export default class App {

    constructor() {

        this.manager = new TaskManager();
        this.ui = new UI();

        this.editId = null;

        this.cacheDOM();

        this.bindEvents();

        this.loadLocalTasks();

        this.updateUI();

    }

    cacheDOM() {

        this.title = document.getElementById("taskInput");
        this.description = document.getElementById("taskDescription");
        this.priority = document.getElementById("priority");
        this.category = document.getElementById("taskType");
        this.dueDate = document.getElementById("dueDate");

        this.addBtn = document.getElementById("addTaskBtn");
        this.updateBtn = document.getElementById("updateTaskBtn");
        this.clearBtn = document.getElementById("clearBtn");

        this.search = document.getElementById("searchInput");
        this.priorityFilter = document.getElementById("filterPriority");
        this.categoryFilter = document.getElementById("filterCategory");

        this.exportBtn = document.getElementById("exportBtn");
        this.importFile = document.getElementById("importFile");

        this.themeBtn = document.getElementById("themeToggle");

    }

    bindEvents() {

        this.addBtn.onclick = () => this.addTask();

        this.updateBtn.onclick = () => this.updateTask();

        this.clearBtn.onclick = () => this.clearForm();

        this.search.addEventListener(
            "keyup",
            debounce(() => this.searchTask(), 300)
        );

        this.priorityFilter.onchange = () => this.filter();

        this.categoryFilter.onchange = () => this.filter();

        this.exportBtn.onclick = () =>
            API.exportTasks(this.manager.getTasks());

        this.importFile.onchange = e =>
            this.importJSON(e);

        this.themeBtn.onclick = () =>
            document.body.classList.toggle("dark");

        document.addEventListener(
            "click",
            e => this.handleActions(e)
        );

    }

    getFormData() {

        return {

            title: this.title.value.trim(),

            description: this.description.value.trim(),

            priority: this.priority.value,

            category: this.category.value,

            dueDate: this.dueDate.value,

            status: "Pending"

        };

    }

    addTask() {

        try {

            const data = this.getFormData();

            Validator.validate(data);

            this.manager.addTask(data);

            Storage.save(this.manager.getTasks());

            Logger.info("Task Added");

            this.clearForm();

            this.updateUI();

        }

        catch (e) {

            alert(e.message);

        }

    }

    updateTask() {

        if (this.editId == null) return;

        this.manager.updateTask(

            this.editId,

            this.getFormData()

        );

        Storage.save(this.manager.getTasks());

        this.editId = null;

        this.clearForm();

        this.updateUI();

    }

    handleActions(e) {

        const btn = e.target.closest("button");

        if (!btn) return;

        const id = Number(btn.dataset.id);

        switch (btn.dataset.action) {

            case "delete":

                this.manager.removeTask(id);

                break;

            case "toggle":

                this.manager.toggleTask(id);

                break;

            case "copy":

                this.manager.duplicateTask(id);

                break;

            case "edit":

                this.fillForm(id);

                return;

            default:

                return;

        }

        Storage.save(this.manager.getTasks());

        this.updateUI();

    }

    fillForm(id) {

        const task = this.manager.findTask(id);

        if (!task) return;

        this.editId = id;

        this.title.value = task.title;

        this.description.value = task.description;

        this.priority.value = task.priority;

        this.category.value = task.category;

        this.dueDate.value = task.dueDate;

    }

    searchTask() {

        const keyword = this.search.value;

        this.ui.render(

            this.manager.search(keyword)

        );

    }

    filter() {

        let tasks = this.manager.getTasks();

        if (this.priorityFilter.value !== "All") {

            tasks = tasks.filter(

                t => t.priority === this.priorityFilter.value

            );

        }

        if (this.categoryFilter.value !== "All") {

            tasks = tasks.filter(

                t => t.category === this.categoryFilter.value

            );

        }

        this.ui.render(tasks);

    }

    async importJSON(e) {

        try {

            const tasks = await API.importTasks(

                e.target.files[0]

            );

            tasks.forEach(task =>

                this.manager.addTask(task)

            );

            Storage.save(this.manager.getTasks());

            this.updateUI();

        }

        catch (err) {

            alert(err);

        }

    }

    loadLocalTasks() {

        const data = Storage.load();

        data.forEach(task =>

            this.manager.addTask(task)

        );

    }

    clearForm() {

        this.ui.clearForm();

    }

    updateUI() {

        this.ui.render(

            this.manager.getTasks()

        );

        this.ui.updateStatistics(

            this.manager.getStatistics()

        );

    }

}