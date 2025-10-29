// una funcion 

// ejemplo de una funcion de callback dentro del foreach (metodo interno JS)
const array = [1,2,3,4,5];
array.forEach(element => {
    console.log(element);
});

console.log("--------");

function operacion(a,b,callback) {
    console.log(callback(a,b));
}

operacion(2,3, (a,b) => a + b);
operacion(2,3, (a,b) => a - b);
operacion(2,3, (a,b) => a * b);
operacion(2,3, (a,b) => a / b);

console.log("--------");

function saludar(nombre) {
    console.log("hola " + nombre);
}

function procesarEntradaUsuario(callback) {
    const nombre = "Pepe";
    callback(nombre)
}

procesarEntradaUsuario(saludar);


console.log("--------.----------");

setTimeout(imprimir, 3000);

function imprimir() {
    console.log("imprimir!");
}

console.log("--------.----------");

