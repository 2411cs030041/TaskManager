export default class Validator {

    static validate(task) {

        if (!task.title.trim()) {

            throw new Error("Task title is required.");

        }

        if (task.title.length < 3) {

            throw new Error(
                "Task title must contain at least 3 characters."
            );

        }

        if (!task.priority) {

            throw new Error(
                "Select task priority."
            );

        }

        if (!task.category) {

            throw new Error(
                "Select task category."
            );

        }

        return true;

    }

}