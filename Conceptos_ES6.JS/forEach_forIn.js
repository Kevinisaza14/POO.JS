// recorre un conjunto de datos (array, NO objetos!!! )
// ARRAY
const array = [1,2,3,4];
array.forEach(num => {
    console.log(num);
});
// Vamos a simular un map con un forEach
const array_vacio = [];
array.forEach(num => {
    array_vacio.push(num);
});
// OBJETOS: ERROR!!!
// const objeto = {
//     "x": 10,
//     "y": 20
// }

// objeto.forEach(dato => {
//     console.log(dato);  
// });

// Para recorrer un objeto literal o JSON tenemos el forIn
const objeto = {
    "x": 10,
    "y": 20
}

for (const key in objeto) {
   console.log("clave:" + key);
   console.log("valor:" + objeto[key]); // objeto["key"]
}