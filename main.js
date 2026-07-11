import App from "./app.js";
import API from "./modules/api.js";

window.addEventListener("DOMContentLoaded", async () => {

    const app = new App();

    // Load sample tasks only if local storage is empty
    if (app.manager.getTasks().length === 0) {

        const sample = await API.fetchTasks();

        sample.forEach(task => {

            app.manager.addTask(task);

        });

        app.updateUI();

    }

});
window.app = app;
window.addEventListener("DOMContentLoaded", async () => {

    const app = new App();

    window.app = app;

    if (app.manager.getTasks().length === 0) {

        const sample = await API.fetchTasks();

        sample.forEach(task => {

            app.manager.addTask(task);

        });

        app.updateUI();

    }

});