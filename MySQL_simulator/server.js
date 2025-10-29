// Simulador de framework "Express JS"

// Este código importa la función createServer del módulo "http" de Node.js, que se utiliza para crear un servidor HTTP.

// importa el módulo (función/método) createServer del paquete "node:http" incluído en JS nativo
const { createServer } = require("node:http");
// Importamos la clase "UsersDatabase" de "mysql.js"
const UsersDatabase = require("./mysql.js");
// Crear una conexión a la database
const UsersDatabaseInstance = new UsersDatabase("localhost", "root", "", "users");
// import validations
const clientValidator = require("./validations.js");

const hostname = 'localhost'; // ip localhost
const port = 3000; // puerto donde escucha peticiones nuestro werserver

/* const urlBasic = 'http://localhost:3000/';

const getUsers = urlBasic + 'users'; //'users?page=0&elements=20';
 */
// Nuestros ENDPOINTS
// Leer todos los usuarios
// GET: http://localhost:3000/users <- Array objects JSON
// Leer un usuario por su ID
// GET: http://localhost:3000/users/{id} <- object JSON
// Crear un usuario nuevo
// POST: http://localhost:3000/users -> object JSON

const server = createServer((req, res) => {
    // Queremos recoger el endpoint de la url de petición del cliente y mediante la prop "url" del objeto "req", hacemos split para obtenerlo
    const urlEndPoint = req.url.split("/"); // ['localhost:3000','users']
    // Recogemos método HTTP
    const method = req.method; // method: GET
    if (urlEndPoint[1] === "users") {
        // user ID
        const userID = urlEndPoint[2];
        // comparamos metodos http
        switch (method) {
            case "GET":
                // leer usuario por su id
                if (userID) {
                    const user = UsersDatabaseInstance.getUserById(userID);
                    if (user) {
                        clientResponses(res, JSON.stringify(user), "Content-Type, application/json", 200);
                        return;
                    }
                    clientResponses(res, "Usuario no encontrado", 'text/plain', 404);
                    return;
                }
                // leer todos los usuarios
                const users = UsersDatabaseInstance.getAllUsers();
                // JSON.stringify(): Convierte valores de JS a JSON tipo String (este formato es necesario para enviarlos al cliente)
                // JSON.parse(): Convierte valores JSON String a valores de JS que podemos gestionar 
                clientResponses(res, JSON.stringify(users),'application/json', 200);
                break;
            case "POST":
                let userBody = "";
                // on(): recorre toda la info que viene del cuerpo del mensaje del cliente y lo acumula en la variable previamente creada "body". El param "data", quiere decir que esta en modo lectura de datos, si es "end", ya ha acabado de leer
                req.on("data", data => userBody += data.toString());
                req.on("end", () => {
                    const userJSON = JSON.parse(userBody);
                    // TODO: Acabar este método POST que almacene en la database el usuario que llega del cliente. Además antes de almacenar, validar que el objeto que llega, no está vacío, y que al menos tenga una prop "id" con valor numérico y otra prop "email" que no esté vacía

                    // validar usuario que llega del cliente
                    if (!clientValidator(userJSON)) {
                        clientResponses(res, "Id y Email del usuario es requerido!", 'text/plain', 400);
                        return;
                    }
                    UsersDatabaseInstance.setUser(userJSON);
                    clientResponses(res, "Usuario registrado correctamente!", 'text/plain', 201);
                });

        }
    } else {
        clientResponses(res, "Endpoint no existe", 'text/plain', 404);
    }

});

// funcion general de respuestas al cliente
function clientResponses(res, response, headerContent, code) {
    res.statusCode = code;
    res.setHeader('Content-Type', headerContent);
    res.end(response);
}

// const conex1 = new UsersDatabase("localhost", "root", "", "users");
// console.log(conex1.getAllUsers());
// creamos una ruta: http://localhost:3000/ que devuelve al cliente "Hello World" y un código 200
// const server = createServer((req, res) => {
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'text/plain');
//     res.end('Hello World!');
// });

// arrancar / levantar el server
server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});