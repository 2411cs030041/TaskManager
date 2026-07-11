export default class User {

    constructor(name) {

        this.name = name;

    }

    welcome() {

        console.log(

            `Welcome ${this.name}`

        );

    }

    logout() {

        console.log(

            `${this.name} Logged Out`

        );

    }

}