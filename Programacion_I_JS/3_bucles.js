// 1- INIT
// 2- COMP
// 3- ACT
console.log("----------- while ------------");
// while (imprimir nums del 1 al 10)
let i = 1; // 1- INIT
while (i<11) { // 2- COMP
    console.log(i);
    i++; // 3- ACT
}
console.log("----------- for ------------");
// for (imprimir nums del 1 al 10)
for (let i=1; i<11; i++) {
    console.log(i);
}
// Lista de asistencia
console.log("----------- Lista de asistencia (ejemplo lectura / recorrer) ------------");
// const dato = 1;
// dato = 2; // error
// const alumnos_clase = ["Miguel"];
// alumnos_clase = ["Pedro"];  // error
// En arrays en JS podemos modificar el valor interno de cualquier posicion ó añadir ó eliminar más valores, pero no volver asignar con el mismo nombre

const alumnos_clase = ["Miguel", "Franyo", "Ignasi", "Antonio", "Pedro", "Albert", "Gisele", "Kevin", "Jimena", "Sergio"];

const buscar_alumno = "Kevin";
// longitud (cantidad de elementos array)
console.log(alumnos_clase.length);
// recorrer todos los alumnos
let esta = false;
for (let i = 0; i < alumnos_clase.length; i++) {
    if (alumnos_clase[i] == buscar_alumno) {
        esta = true;
        break;
    } 
}

if (esta) {
    console.log(buscar_alumno + " esta en clase");
} else {
    console.log(buscar_alumno + " no esta en clase");
}

// Escribir 10 numeros aleatorios del 1 al 5 en un array
console.log("----------- Aleatorios (ejemplo escritura) ------------");

// [1,4,2,2,5,4,1,2,1,3]
// Math.random(): Numero aleatorio del 0 al 1
let numero_aleat = Math.random();
numero_aleat = (Math.floor(numero_aleat * 5) + 1); // Math.floor: Redondea a la baja
// cómo añadir datos a un array
// forma 1 (directa con su posicion)
const x = [1];
x[1] = 2; 
// forma 2 (metodo push())

// for con la forma 1
const array_forma1 = []; // init array vacio
for (let i = 0; i < 10; i++){
    array_forma1[i] = Math.floor(Math.random() * 5) + 1;
}
// for con la forma 2
const array_forma2 = []; // init array vacio
for (let i = 0; i < 10; i++){
    array_forma2.push(Math.floor(Math.random() * 5) + 1);
}
console.log(array_forma1);
console.log(array_forma2);

console.log("----------- forEach ------------");
alumnos_clase.forEach(alumno => {
    console.log(alumno);
});
