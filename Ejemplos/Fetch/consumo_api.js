// https://random-data-api.com/api/v2/users
const size = 10;
const url_api = "https://random-data-api.com/api/v2/users?size=" + size;

/* fetch(url_api)
    .then(data => data.json())
    .then(users => console.log(users))
    .catch(error => console.log(error)) */

// TODO: Crear un script que imprima por consola de un total de 10 usuarios, sólamente los emails que tengan como plan de suscripción "Gold". Si coincide que no ha resultado, imprimir "No hay usuarios con plan de suscripción Gold".

/* fetch("https://random-data-api.com/api/v2/users?size=10")
    .then(data => data.json())
    .then(users => gestionarusers(users))
    .catch(error => console.log(error))

function gestionarusers(users) {
    let result = false;
    users.forEach(user => {
        if (user.subscription.plan === "Gold") {
            console.log(user.email);
            result = true;
        }
    });
    if (!result) {
        console.log("No hay usuarios con plan de suscripción Gold");
    }
} */

//  https://api.idescat.cat/emex/v1/nodes.json?tipus=mun&


// Almacenar en un array los nombres de todos los municipos de catalunya, imprimir los nombres y la cantidad.

/* fetch("https://api.idescat.cat/emex/v1/nodes.json?tipus=mun&lang=es")
    .then(Response => Response.json())
    .then(nombres => gestionarcat(nombres))
    .catch(error => console.log(error))

function gestionarcat(nombres) {
    const municipos = nombres.fitxes.v.map(mun => mun.content);
    const municipos_can = municipos.length;
    console.log(municipos);
    console.log(`Hay: ${municipos_can} municipios`);
    
} */

// TODO: buscar una api de peliculas. 
// 1- Guardar en un array e imprimir todas las peliculas entre la decada de 1970 a 1980.
// 2- Imprimir la primera pelicula que encuentres del género "Comedia".
// 3- Imprimir la nota media (rating) de las peliculas de genero Ciencia Ficcion.

// https://freetestapi.com/api/v1/movies

fetch("https://freetestapi.com/api/v1/movies")
    .then(data => data.json())
    .then(movies => getPeliculas(movies))
    .catch(error => console.log(error))

function getPeliculas(movies) {
    const map_array = (movies.map(
        obj => obj.year >= 1970 && obj.year <= 1980 && obj.title )
    );
    
    const array_year = []
    movies.forEach(movie => {
        if (movie.year >= 1970 && movie.year <= 1980) {
            array_year.push(movie.title)
        }
    });
    console.log(array_year);
    
    map_array.forEach(year => {
        if (year >= 1970 && year <= 1980) {
            console.log(map_array.title);
            console.log("1");
        }
    });
    //console.log(map_array);
    /* 
    if (map_array) {
        console.log("entre");
        console.log(map_array.title);
    } */
    const filtro = movies.find(obj => obj.year >= 1970 && obj.year <= 1980);
    if (filtro) {
    }
    // 2.
    if (movies.find(obj => obj.genre === "comedy")){
        console.log("2");
        console.log(movies.find(obj => obj.genre === "Comedy"));
    } else {
        console.log("2");
        console.log(`No se encontraron peliculas con genero "Comedy"`);
    }
    // 3.
    const array_rating = (movies.map(x => x.rating))
    let sum = array_rating.reduce((previous, current) => current += previous);
    let avg = sum / array_rating.length;
    console.log("3");
    console.log(avg);
}
