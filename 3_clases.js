// - Clase: Plantilla / Fábrica que define las características de un objeto.
class persona {
    constructor(e, a, p, pr, ec, an) {
        this.edad = e;
        this.altura = a;
        this.Pais_origen = p;
        this.Profesion = pr;
        this.Estado_civil = ec;
        this.Antecedentes = an;
    }
}

// Instancia
const Pepe = new persona(40, 180, "España", "Camarero", "Casado", true);
const Maria = new persona(35, 175, "España", "Azafata", "Soltera", false);

console.log(Pepe);
console.log(Maria);
console.log(Pepe.edad);
console.log(Maria.edad);

//---------------------
// Mismo ejemplo sin constructor
class persona_ {
    edad;
    altura;
    Pais_origen;
    Profesion;
    Estado_civil;
    Antecedentes;
}
//instancias
const Luis = new persona_();
Luis.edad = 20;
Luis.altura = 176;
Luis.Pais_origen = "Rusia";
Luis.Profesion = "Developer";
Luis.Estado_civil = "Casado";
Luis.Antecedentes = false;
console.log(Luis);

//---------------------

class Coche_Seat {
    constructor(modelo, any, color, puertas, potencia, cilindrada) {
        this.modelo = modelo;
        this.any = any;
        this.color = color;
        this.puertas = puertas;
        this.potencia = potencia;
        this.cilindrada = cilindrada;
    }
    get antiguedad() { // crear metodo dentro de clases
        const fechaObj = new Date();
        return fechaObj.getFullYear() - this.any;
    }
    imprimir_todos_datos () {
        console.log(`
            Modelo: ${this.modelo}
            Año: ${this.any}       
            Color: ${this.color}
            Puertas: ${this.puertas}
            Potencia: ${this.potenciaa}
            Cilindrada: ${this.cilindrada}
            Antiguedad: ${this.antiguedad}
        `);
    }
    set pintar(color){
        this.color = color;
    }
}

const coche1 = new Coche_Seat("Leon", 2006, "Rojo", 5, 100, 1900);
console.log(coche1.antiguedad);
coche1.imprimir_todos_datos();
console.log(coche1.pintar = "Azul" );

// Ejercicio. Crear una clase con constructor, 4 props y 2 metodos. Comprobar con instancias.

class juego {
    constructor(nombre, calidad, crossplay, duracion) {
        this.nombre = nombre;
        this.calidad = calidad;
        this.crossplay = crossplay;
        this.duracion = duracion;
    }
    busqueda(calidad){
        if (this.calidad > calidad) {
            return this.nombre;
        } else {
            console.log("busqueda sin resultados");
            return ;
        }
    }
    set opiniones(comentarios){
        this.opiniones = comentarios;
    }
}
const juego1 = new juego("war", 10, true, 210);
const juego2 = new juego("zone", 8, true, 520);
const juego3 = new juego("map", 2, false, 50);

console.log(juego1);
console.log(juego2);
console.log(juego3);
//console.log(juego.opiniones = "excelente");
//juego3.busqueda(4);


class LibroDB {
    // definimos una prop. Estatica tipo array. Esta propiedad es compartida por todas las instacnasi de la clase libroDB
    static libreria = [];
    // definimos método estático
    static addlibro(objLibro) {
        this.libreria.push(objLibro)
    }
}

//Generamos dos obj libros
const libro1 = {
    titulo: "El señor de los anillos",
    autor: "Tolkien"
}
const libro2 = {
    titulo: "1894",
    autor: "geoge Orwell"
}

LibroDB.addlibro(libro1);
LibroDB.addlibro(libro2);



console.log(LibroDB.libreria);




