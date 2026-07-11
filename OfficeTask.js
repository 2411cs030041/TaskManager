import Task from "./Task.js";

export default class OfficeTask extends Task {

    constructor(
        id,
        title,
        description,
        priority,
        dueDate,
        status
    ) {

        super(

            id,

            title,

            description,

            priority,

            "Office",

            dueDate,

            status

        );

    }

    getCategory() {

        return "💼 Office";

    }

}