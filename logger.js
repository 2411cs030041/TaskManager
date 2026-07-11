export default class Logger {

    static info(message) {

        console.log(

            "%cINFO",

            "color:green;font-weight:bold",

            message

        );

    }

    static warning(message) {

        console.warn(

            "%cWARNING",

            "color:orange;font-weight:bold",

            message

        );

    }

    static error(message) {

        console.error(

            "%cERROR",

            "color:red;font-weight:bold",

            message

        );

    }

}