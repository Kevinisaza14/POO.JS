// TODO:
// OBJETOS LITERALES Y MÉTODOS MAP, FILTER Y REDUCE
// Nivel Básico: Creación y Recorrido
// 1- Crear un objeto persona: Crea un objeto llamado persona con las propiedades nombre, edad, ciudad y hobbies. Asigna valores a las propiedades.
console.log("--- Ejer 1 ---");
const Persona = {
    nombre: "Eduardo",
    edad: 3,
    ciudad: "Barcelona",
    hobbies: "fumar"
}

// 2- Acceder a propiedades: Imprime en consola el nombre y la ciudad de la persona.
console.log("--- Ejer 2 ---");
console.log(Persona.nombre, Persona.ciudad);

// 3- Agregar una propiedad: Agrega una nueva propiedad llamada profesión al objeto persona.
console.log("--- Ejer 3 ---");
Persona.profesion = "mesero";

// 4- Recorrer propiedades: Utiliza un bucle for...in para imprimir todas las propiedades y sus valores del objeto persona.
console.log("--- Ejer 4 ---");
for (const prop in Persona) {
    console.log(`${prop}: ${Persona[prop]}`);
}

// Nivel Intermedio: Métodos de arrays en Objetos
// 5- Crear un array de objetos: Crea un array llamado libros que contenga varios objetos, cada uno representando un libro con propiedades como titulo, autor y año.
console.log("--- Ejer 5 ---");
const libros = [
    {
        titulo: "El señor de las moscas",
        autor: "William Golding",
        year: 1954
    },
    {
        titulo: "Don Quijote de la Mancha",
        autor: "Miguel de Cervantes",
        year: 1605
    },
    {
        titulo: "Sin noticias de Gurb",
        autor: "Eduardo Mendoza",
        year: 1991
    },
]
// 6- Filtrar libros: Utiliza el método filter para encontrar todos los libros publicados después de un determinado año. 
console.log("--- Ejer 6 ---");
const libros_1980 = libros.filter(libro => libro.year >= 1980);
// const libros_1980 = libros.filter(function (libro) { return libro.year >= 1980});
console.log(libros_1980);
// 7- Obtener títulos: Utiliza el método map para crear un nuevo array que contenga solo los títulos de los libros.
console.log("--- Ejer 7 ---");
const array_map = libros.map(obj => obj.titulo);
console.log(array_map);

// 8- Sumar páginas: Añadir una propiedad llamada paginas a cada libro con un valor aleatorio entre 100 y 500. Utiliza el método reduce para sumar el total de páginas de todos los libros.
console.log("--- Ejer 8 ---");
libros.forEach(libro => {
    libro.paginas = Math.floor((Math.random()*400)+100)
});
const suma = libros.reduce((total, valorActual) => total + valorActual.paginas, 0);
console.log(`Cantidad de paginas: ${suma}`); // 10

// Nivel Avanzado: Manejo de Objetos Anidados
// 9- Objeto con objetos anidados: Crea un objeto biblioteca que tenga una propiedad libros que sea un array de objetos (igual al ejercicio 5). Además, agrega una propiedad autorFavorito que sea otro objeto con propiedades como nombre y librosPublicados.
console.log("--- Ejer 9 ---");
const biblioteca = {
    libros, // lo mismo que libros: libros
    autorFavorito: {
        nombre: "Eduardo Mendoza",
        librosPublicados: 1
    }
}
// 10- Buscar libros de un autor: Escribe una función que tome como parámetro el nombre de un autor y devuelva un array con todos los libros de ese autor en la biblioteca.
console.log("--- Ejer 10 ---");
// function buscarAutor(autor) {
//     return biblioteca.libros.filter(libro => libro.autor === autor);
// }

const buscarAutor = autor => biblioteca.libros.filter(libro => libro.autor === autor)
console.log(buscarAutor("Eduardo Mendoza"));


// 11- Contar libros de un autor: Escribe una función que tome como parámetro el nombre de un autor y devuelva el número de libros de ese autor en la biblioteca.

console.log("--- Ejer 11 ---");
const contarAutor = autor => buscarAutor(autor).length
const autor = "Eduardo Mendoza";
console.log(`Cantidad de libros de ${autor}: ${contarAutor(autor)}`);
// 12- Buscar autor favorito: Escribe una función que devuelva el nombre del autor favorito de la biblioteca.
console.log("--- Ejer 12 ---");
const getAutorFav = () => biblioteca.autorFavorito.nombre;
console.log(getAutorFav());

// CLASES Y MÉTODOS ASÍNCRONOS
// Nivel Básico: Creación y Recorrido
// 1- Crear una clase: Crea una clase llamada Persona con las propiedades nombre, edad, ciudad y hobbies. Asigna valores a las propiedades.
console.log("--- Ejer 1 ---");
class PersonaClass {
    constructor (nombre, edad, ciudad, hobbies) {
        this.nombre = nombre;
        this.edad = edad;
        this.ciudad = ciudad;
        this.hobbies = hobbies;
    }
}

// 2- Acceder a propiedades: Imprime en consola el nombre y la ciudad de la persona.
console.log("--- Ejer 2 ---");
const persona1 = new PersonaClass("Joan", 33, "Girona", "Menjar xuxos");
console.log(`${persona1.nombre}, vive en ${persona1.ciudad}`);
// 3- Agregar un método: Agrega un método llamado saludar a la clase Persona que imprima un saludo con el nombre de la persona. ver "Object.prototype
console.log("--- Ejer 3 ---");
PersonaClass.prototype.saludar = function () { console.log(`Hola me llamo ${this.nombre}`)};
persona1.saludar();

// Nivel Intermedio: Métodos Asíncronos
// 4- Crear una clase con método asíncrono: Crea una clase llamada API que tenga un método asíncrono llamado obtenerDatos que devuelva los datos de una API. Puedes usar la API de tu elección.
console.log("--- Ejer 4 ---");
class API {
    constructor(apiName, url) {
        this.apiName = apiName;
        this.url = url
    }
    async obtenerDatos() {
        const response = await fetch(this.url);
        return await response.json();
    }
}
// 5- Consumir el método asíncrono: Llama al método obtenerDatos de la clase API e imprime en consola los datos obtenidos.
console.log("--- Ejer 5 ---");
/* const api1 = new API("random-api", "https://random-data-api.com/api/v2/users");
api1.obtenerDatos()
     .then(user => console.log(user))
    .catch(error => console.error(error)) */

// Nivel Avanzado: Manejo de Clases Heredadadas con Métodos Asíncronos y Promesas
// 6- Crear una clase heredada: Crea una clase llamada Usuario que herede de la clase Persona y añade un método llamado conectar a la clase Usuario que imprima "Conectando a la base de datos...".
console.log("--- Ejer 6 ---");
class Usuario extends PersonaClass {
    conectar() {
        console.log("Conectando a la base de datos...");
    }
    async obtenerDatos() {
        const response = await fetch("https://random-data-api.com/api/v2/users");
        return await response.json();
    }
    obtenerDatosPromesa() {
        return new Promise((resolve, reject) => {
            resolve(
                fetch("https://random-data-api.com/api/v2/users")
                .then(response => response.json())
                .then(user => console.log(user))
            )
        })
    }
}
const usuario1 = new Usuario("Maria", 23, "Lleida", "Cazar");
console.log(usuario1);
// 7- Crear un método asíncrono en la clase heredada: Añade un método asíncrono llamado obtenerDatos a la clase Usuario que devuelva los datos de una API. Puedes usar la API de tu elección.
console.log("--- Ejer 7 ---");
// 8- Consumir el método asíncrono de la clase heredada: Llama al método obtenerDatos de la clase Usuario e imprime en consola los datos obtenidos.
console.log("--- Ejer 8 ---");
usuario1.obtenerDatos()
.then(user => console.log(user))
.catch(error => console.error(error))
// 9- Crear un método asíncrono en la clase heredada con promesas: Añade un método asíncrono llamado obtenerDatosPromesa a la clase Usuario que devuelva los datos de una API utilizando promesas. Puedes usar la API de tu elección.
console.log("--- Ejer 9 ---");
usuario1.obtenerDatosPromesa();