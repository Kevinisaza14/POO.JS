// El método fecth nos permite realizar peticiones a una URL, pudiendo gestionar la respuesta asíncronamente.
// Vemos que la gestión de la respuesta es mediante "then" y "catch", eso quiere decir que internamente el metodo fetch retorna una promesa.
// sintaxis:
// fetch(url)
//     .then()
//     .catch()

// ejemplo gestion de datos asícronos a una url
// que devuelve datos en formato JSON
fetch(url)
    // datos.json(): Convierte los datos que llegan de una URL a json entendible por JS,como este metodo tiene otra promesa, añado otro "then"para esperar el resultado
    .then(datos => datos.json())
    .then(resultado => console.log(resultado))
    .catch(error => console.log(error))
    