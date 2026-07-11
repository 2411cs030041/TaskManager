import { STORAGE_KEY } from "../config.js";

export default class Storage {

    static save(tasks) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );

    }

    static load() {

        const data = localStorage.getItem(STORAGE_KEY);

        if (!data) return [];

        try{

    return JSON.parse(data);

}

catch{

    return [];

}

    }

    static clear() {

        localStorage.removeItem(STORAGE_KEY);

    }

}