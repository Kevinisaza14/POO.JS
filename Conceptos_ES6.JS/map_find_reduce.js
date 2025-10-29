// Método map(): Crea un nuevo array con los resultados de la llamada a la función indicada, aplicada a cada uno de sus elementos. 
const array = [1, 4, 9, 16];
const resultado = array.map(x => x * 2);
console.log(resultado); // [ 2, 8, 18, 32 ]
// Ejemplo con objetos
const array_obj = [
    {
        nombre: "Armando",
        ciudad: "Barcelona"
    },
    {
        nombre: "María",
        ciudad: "Madrid"
    }
];

// Almacenar en un array los valores de Barcelona y Madrid ["Barcelona", "Madrid"]
// Con forEach
const array_ciudades = [];
array_obj.forEach(objeto => {
    array_ciudades.push(objeto.ciudad);
})
console.log(array_ciudades);
// Con map
const array_ciudades_ = array_obj.map(objeto => objeto.ciudad);
console.log(array_ciudades_);
console.log("-----------");

// Método find(): Devuelve el primer elemento que cumple la condicion
// Ejemplo: Imprimir el primer objeto que sea de Barcelona
console.log(array_obj.find(obj => obj.ciudad === "Barcelona"));

// Método reduce(): es un método que nos permite reducir, mediante una función que se le pasa como argumento, todos los elementos de un array, devolviendo un único valor.
// Ejemplo
const array_1 = [1, 2, 3, 4];
const suma = array_1.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
console.log(suma); // 10

// Ejemplo con objetos
const arrayObjetos = [{nombre: 'Armando'}, {nombre: 'María'}];
const nombres = arrayObjetos.reduce((acumulador, valorActual) => acumulador + valorActual.nombre, ',');
console.log(nombres); // Armando, María

// Ejemplo con objetos y array
const arrayObjetos2 = [{nombre: 'Armando'}, {nombre: 'María'}];
const nombres2 = arrayObjetos2.reduce((acumulador, valorActual) => acumulador.concat(valorActual.nombre), []);
console.log(nombres2); // ["Armando", "María"]