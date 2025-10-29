// La programación asíncrona es una técnica que permite a tu programa iniciar una tarea de larga duración y seguir respondiendo a otros eventos mientras esa tarea se ejecuta, en lugar de tener que esperar hasta que esa tarea haya terminado. Una vez que dicha tarea ha finalizado, tu programa presenta el resultado.

// Muchas de las funciones proporcionadas por los navegadores, especialmente las más interesantes, pueden tardar mucho tiempo en ejecutarse. Es precisamente por eso por lo que esas funciones son asíncronas.

// Simulamos una petición a un servidor que nos devuelve un objeto Usuario

// function getUsuario() {
//     setTimeout(() => {
//         return {
//             username: "Pepe",
//             email: "pepe@gmail.com",
//             password: "123456"
//         }
//     }, 3000);
// }

// console.log(getUsuario());

// Esta función de arriba, es llamada dentro de una consola, y esto hace que dicha consola espere en ese instante un retorno de valor. Como la función no devuelve nada hasta pasados 3 segundos, esa consola nos imprime "undefined"
// Para solucionar esto, añadimos una Promesa dentro de la función. 

function getUsuario() {
    // promesa: Mediante dos métodos (resolve, reject) que se pasan por parámetro de callback, gestionamos el "ok" ó "ko" respectivamente
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve ({
                username: "Pepe",
                email: "pepe@gmail.com",
                password: "123456"
            })
        }, 3000);
    })
}
// Si tenemos una función que devuelve una promesa (asincronía), en la llamada de esa funcion (ya que nos devuelve un objeto) podemos llamar a los metodos "then" -> "ok" ó "catch" -> "ko".
console.log("Proceso 1");
getUsuario().then(usuario => console.log("Proceso 2: " + usuario.username))
console.log("Proceso 3");
console.log("----------------------------");
const paises = [
    {
        "codigo": "ES",
        "nombre": "España",
        "capital": "Madrid"
    },
    {
        "codigo": "PT",
        "nombre": "Portugal",
        "capital": "Lisboa"
    },
    {
        "codigo": "FR",
        "nombre": "Francia",
        "capital": "París"
    },
];
console.log("------------------");

// TODO: 
// 1- Forzar el error de una llamada a la función simulando tiempo de espera en el retorno de los países
// 2- Gestionar la asincrónia mediante una promesa, y en el caso de que no hubiera paises en el array, devolver un mensaje de error "No se encontraron países"
console.log("sincrono sin error (pinta datos)");
function getPaises() {
    return paises.map(pais => pais.nombre)
}
console.log(getPaises());
console.log("sincrono con error (no pinta datos)");
function getPaises_nodata() {
    setTimeout(() => {
        return paises.map(pais => pais.nombre)
    }, 1000);
}
console.log(getPaises_nodata());
console.log("asincrono sin error (pinta datos)");
function getPaises_async() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (paises.length === 0) {
                reject("No se encontraron paises")
            } else {
                resolve(paises.map(pais => pais.nombre))
            }     
        }, 1000);
    })
}

getPaises_async()
    .then(paises => console.log(paises))
    .catch(error => console.log(error))


// Lo que acabamos de ver es la gestión de datos mediante asincronía con el "then" y "catch". Hemos visto que para poder utilizar estos métodos, necesitamos que la función devuelva una promesa. 
// En JS podemos gestionar todo esto mismo mediante "async" y "await". Lo primero que tenemos que tener en cuenta es que para utilizar "await", se necesita que esté envuelto en una función con "async"
console.log("async-await");
function getSaludo() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
           resolve("Hola!")
        }, 1000);
    })
}

async function getSaludoAsync() {
    const saludo = await getSaludo();
    console.log(saludo);
}

getSaludoAsync();