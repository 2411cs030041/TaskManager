import Logger from "./logger.js";

export default class API {

    static async fetchTasks() {

        try {

           const response=await fetch("js/data/sample.json");

            if (!response.ok) {

                throw new Error("Unable to load sample tasks.");

            }

            const data = await response.json();

            Logger.info("Sample tasks loaded.");

            return data;

        }

        catch (error) {

            Logger.error(error.message);

            return [];

        }

    }

    static async exportTasks(tasks) {

        const blob = new Blob(

            [JSON.stringify(tasks, null, 4)],

            {

                type: "application/json"

            }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "tasks.json";

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(url);

    }

    static importTasks(file) {

        return new Promise((resolve, reject) => {

            const reader = new FileReader();

            reader.onload = e => {

                try {

                    const data = JSON.parse(

                        e.target.result

                    );

                    resolve(data);

                }

                catch {

                    reject(

                        "Invalid JSON File"

                    );

                }

            };

            reader.onerror = () => {

                reject(

                    "Unable to Read File"

                );

            };

            reader.readAsText(file);

        });

    }

}