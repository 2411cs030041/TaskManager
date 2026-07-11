export default class Task {

    constructor(
        id,
        title,
        description,
        priority,
        category,
        dueDate,
        status = "Pending"
    ) {

        this.id = id;
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.category = category;
        this.dueDate = dueDate;
        this.status = status;
        this.completed = false;

        // Symbol ID
        this.uniqueId = Symbol(id);

        this.createdAt = new Date();

    }

    toggle() {

        this.completed = !this.completed;

        this.status = this.completed
            ? "Completed"
            : "Pending";

    }

    update(data) {

        Object.assign(this, data);

    }

    getCategory() {

        return this.category;

    }

    toJSON() {

        return {

            id: this.id,

            title: this.title,

            description: this.description,

            priority: this.priority,

            category: this.category,

            dueDate: this.dueDate,

            status: this.status,

            completed: this.completed

        };

    }

}