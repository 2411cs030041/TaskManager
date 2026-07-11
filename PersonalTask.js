import Task from "./Task.js";

export default class PersonalTask extends Task {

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

            "Personal",

            dueDate,

            status

        );

    }

    getCategory() {

        return "🏠 Personal";

    }

}