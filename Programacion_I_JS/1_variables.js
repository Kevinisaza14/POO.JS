
var numero = 1;
var saludo = "Saludo";
var falso = false;
var arraY = [1, "Hola", true];
console.log(numero);
//diferencias entre var, let y const
console.log("---- Var ---");
// ambito (scope) global
var x = 1; 
console.log(x);
if (x == 1) {
    console.log(x);
}

console.log("---- let ---");
// ambito local. Podremos leer la variable de fuera a dentro del bloque pero no al contrario
let y = 1;
if (y == 1) {
    console.log(y);
}
if (y == 1) {
    let z = 1;
    console.log(z);
}
// console.log(z); ReferenceError: z is not defined
console.log("---- const ---");
// const: mismo comportamiento que let añadiendo que no podemos modificar valor
const j = 10;
// j = 11;  TypeError: Assignment to constant variable.

//Template Strings (Concatenar)
let dia = 2;
let mes = 9;
let any = 2024;
console.log("hoy es " + dia + "/" + mes + "/" + any);
console.log(`Hoy es ${dia}/${mes}/${any}`);