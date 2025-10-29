// Simulador de paquete npm "mysql2"

// traemos los datos de database.js 
const { connexData, usersDB } = require("./database.js");
// TODO: 
// 1- Crear una clase "UsersDatabase"
// 2- Constructor (pensar que props tendrías que inicializar) y que contenga una llamada a un método "checkConnection"
// 3- Desarrollar "checkConnection" y comprobar

class UsersDatabase {
    // constructor
    constructor(host, user, password, database, port=3306) {
        this.host = host;   
        this.user = user;
        this.password = password;
        this.database = database;
        this.port = port;
        this.checkConnection();
    }
    // verifica si los datos de conexión proporcionados por el usuario son correctos
    checkConnection() {
        // destructuring
        const { host, user, password, database } = connexData;
        if (this.host !== host || this.user !== user || this.password !== password || this.database !== database) {
            // Lanzamos excepcion de error
            throw new Error("Error en conexión a la base de datos!");
        }
        console.log("Conectado a la base de datos " + this.database);
    }
    // Métodos que se encargan del CRUD (Create, Read, Update, Delete)
    getAllUsers() {
        return usersDB;
    }
    
    getUserById(userID) {
        return usersDB.find(user => user.id === parseInt(userID))
    }

    postUser(userJSON) {
        usersDB.push(userJSON);
    }
}

module.exports = UsersDatabase;