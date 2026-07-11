import PersonalTask from "./PersonalTask.js";
import OfficeTask from "./OfficeTask.js";

export default class TaskManager {

    constructor() {

        this.tasks = [];

        this.nextId = 1;

    }

    addTask(data) {

        let task;

        if (data.category === "Office") {

            task = new OfficeTask(

                this.nextId++,

                data.title,

                data.description,

                data.priority,

                data.dueDate,

                data.status

            );

        } else {

            task = new PersonalTask(

                this.nextId++,

                data.title,

                data.description,

                data.priority,

                data.dueDate,

                data.status

            );

        }

        this.tasks.push(task);

    }

    removeTask(id) {

        this.tasks = this.tasks.filter(

            task => task.id != id

        );

    }

    updateTask(id, updatedData) {

        const task = this.findTask(id);

        if (task) {

            task.update(updatedData);

        }

    }

    toggleTask(id) {

        const task = this.findTask(id);

        if (task) {

            task.toggle();

        }

    }

   duplicateTask(id) {

    const task = this.findTask(id);

    if (!task) return;

    this.addTask({

        title: task.title + " (Copy)",

        description: task.description,

        priority: task.priority,

        category: task.category,

        dueDate: task.dueDate,

        status: "Pending"

    });

}

    clearAll() {

        this.tasks = [];

    }

    findTask(id) {

        return this.tasks.find(

            task => task.id == id

        );

    }

    getTasks() {

        return this.tasks;

    }

    search(keyword) {

        return this.tasks.filter(task =>

            task.title
                .toLowerCase()
                .includes(keyword.toLowerCase())

        );

    }

    filterByPriority(priority) {

        if (priority === "All")

            return this.tasks;

        return this.tasks.filter(

            task => task.priority === priority

        );

    }

    filterByCategory(category) {

        if (category === "All")

            return this.tasks;

        return this.tasks.filter(

            task => task.category === category

        );

    }

    getStatistics() {

        return {

            total: this.tasks.length,

            completed: this.tasks.filter(

                task => task.completed

            ).length,

            pending: this.tasks.filter(

                task => !task.completed

            ).length

        };

    }

    *[Symbol.iterator]() {

        for (const task of this.tasks) {

            yield task;

        }

    }

}