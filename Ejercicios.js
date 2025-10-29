// Ejercicio 1
// Confeccionar una clase Empleado, definir como atributos su nombre y sueldo.
// Definir un método “inicializar” que envíe como dato el nombre y sueldo. 
// Plantear un segundo método que imprima el nombre y un mensaje si debe o no pagar impuestos (si el sueldo supera a 3000 paga impuestos)
// Comprobar con instancias.
class Empleado {
    inicializar(nombre, sueldo) {
        this.nombre = nombre;
        this.sueldo = sueldo;
    }
    impuestos() {
        console.log(this.nombre);
        if (this.sueldo > 3000) {
            console.log("Debe pagar impuestos");
        } else {
            console.log("No debe pagar impuestos");
        }
    }
}
const Empleado1 = new Empleado();
Empleado1.inicializar("Maria", 120);
Empleado1.impuestos();


// Ejercicio 2
// Confeccionar una clase Empleado, definir como atributos su nombre y sueldo. El constructor recibe como parámetros el nombre y el sueldo, en caso de no pasar el valor del sueldo inicializarlo con el valor 1000.
// Confeccionar otro método que imprima el nombre y el sueldo.
// Crear luego dos objetos de la clase Empleado, a uno de ellos no enviarle el sueldo.
console.log("-----------2--------------");

class Empleado_ {
    constructor(nombre, sueldo) {
        this.nombre = nombre;
        if (sueldo==null) {
            this.sueldo = 1000;
        } else {
            this.sueldo = sueldo;
        }
    }
    imprimir() {
        console.log(`El nombre es: ${this.nombre} tiene un sueldo de: ${this.sueldo}`);
    }
}
const empleado2 = new Empleado_("Manuel");
const empleado4 = new Empleado_("Tael", 1500);
empleado2.imprimir();
empleado4.imprimir();


// Ejercicio 3
// Confeccionar una clase Persona que tenga como atributos el nombre y la edad. Definir como métodos uno que cargue los datos personales y otro que los imprima. Plantear una segunda clase Empleado que herede de la clase Persona. Añadir un atributo sueldo y los métodos de cargar el sueldo e imprimir su sueldo. Definir un objeto de la clase Persona y llamar a sus métodos. También crear un objeto de la clase Empleado y llamar a sus métodos.
// Comprobar herencia.
console.log("-----------3--------------");
class Persona {
    datos(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    imprimir() {
        console.log(`El nombre es ${this.nombre} y su edad: ${this.edad}`);
    }
}
class Empleado3 extends Persona {
    constructor(nombre, edad, sueldo) {
        //super.datos(nombre, edad);
        //this.sueldosetmethod = sueldo;
    }
    set sueldosetmethod(sueldo) {
        this.sueldo = sueldo;
    }
    get sueldogetmethod() {
        return this.sueldo;
    }
    methodsueldo(){
        console.log(`Su sueldo es de: ${this.sueldo}`);
    }
}

const person1 = new Persona("Bod", 19);
person1.imprimir();

console.log("----");
const empleado1 = new Empleado3();
empleado1.datos("manit", 22);
empleado1.sueldosetmethod = 1800;
empleado1.imprimir();
empleado1.methodsueldo();
empleado1.sueldogetmethod;

// Ejercicio 4
// Crear una clase llamada Persona. Sus atributos son: nombre, edad y DNI. Construye los siguientes métodos para la clase:
// - Un constructor, donde se inicializan las propiedades.
// - Los setters y getters para cada uno de las propiedades. 
// - mostrar(): Muestra los datos de la persona.
// - esMayorDeEdad(): Devuelve un valor lógico indicando si es mayor de edad.

console.log("-------------4------------");
class Persona_ {
    constructor(nombre, edad, dni) {
        this.nombre = nombre;
        this.ageSetMethod = edad;
        this.dni = dni;
    }
    set ageSetMethod(edad) {
        if (edad < 0) {
            // lanzamos excepcion de error 
            throw new Error("Error age");
        }
        this.edad = edad;
    }

    mostrar() {
        console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, DNI: ${this.dni}`);
    }
    esMayorDeEdad() {
        if (this.edad < 19) {
            return false;
        } else {
            return true;
        }
    }
}
const personprueba = new Persona_("anton", 24, "12345678A");
const personprueba2 = new Persona_("mera", 14, "12335578Z");
personprueba.mostrar();
personprueba2.mostrar();
console.log(personprueba.esMayorDeEdad());
console.log(personprueba2.esMayorDeEdad());


// Ejercicio 5
// Crea una clase llamada Cuenta que tendrá las siguientes propiedades: titular (que es una persona) y cantidad. Construye los siguientes métodos para la clase:
// - Un constructor, donde se inicializan las propiedades.
// - Los setters y getters para cada uno de los atributos. La propiedad “cantidad” no se puede modificar directamente, sólo ingresando o retirando dinero.
// - mostrar(): Muestra los datos de la cuenta.
// - ingresar(cantidad): se ingresa una cantidad a la cuenta, si la cantidad introducida es negativa, no se hará nada.
// - retirar(cantidad): se retira una cantidad a la cuenta. La cuenta puede estar en números rojos.
console.log("-------------5------------");

class Cuenta {
    #cantidad
    constructor(t, cantidad) {
        this.titular = new Persona_(t[0], t[1], t[2]);
        this.#cantidad = cantidad;
    }
    set ingresar(cantidad) {
        if (cantidad >= 0) this.#cantidad += cantidad; 
    }
    set retirar(cantidad) {
        this.#cantidad -= cantidad; 
    }
    mostrar() {
        return `Nombre: ${this.titular.nombre}, Edad: ${this.titular.edad} DNI; ${this.titular.dni} ${this.#cantidad}`
    }
}
//const cuenta1 = new Cuenta("mateo Parra", 45, "129382102A");
const cuenta1 = new Cuenta(["mateo Parra", 45, "129382102A"], 1000);
console.log(cuenta1.mostrar());

//console.log(cuenta1.cantidadgetmethod());


// Ejercicio 6
// Vamos a definir ahora una “Cuenta Joven”, para ello vamos a crear una nueva clase “CuentaJoven” que deriva de la anterior (ejercicio 5). Cuando se crea esta nueva clase, además del titular y la cantidad se debe guardar una bonificación que estará expresada en tanto por ciento. Construye los siguientes métodos para la clase:
// - Un constructor.
// - Los setters y getters para el nuevo atributo.
// - En esta ocasión los titulares de este tipo de cuenta tienen que ser mayor de edad., por lo tanto hay que crear un método esTitularValido() que devuelve verdadero si el titular es mayor de edad pero menor de 25 años y falso en caso contrario.
// - Además la retirada de dinero sólo se podrá hacer si el titular es válido.
// - El método mostrar() debe devolver el mensaje de “Cuenta Joven” y la bonificación de la cuenta.
// Piensa los métodos heredados de la clase madre que hay que reescribir.

console.log("--------------6----------------");

class CuentaJoven extends Cuenta {
    constructor(titular, cantidad, bonificacion) {
        super(titular, cantidad);
        this.bonificacion = bonificacion;

    }
    set bonificacionsetmethod(bonificacion) {
        this.bonificacion = bonificacion; 
    }
    get bonificaciongetmethod() {
        return this.bonificacion; 
    }
    esTitularValido(){
        // Si retornamos una comparativa, nos ahorramos el IF
        return this.titular.edad > 17 && this.titular.edad < 25;
    }
    retirar_dinero(c){
        if (this.esTitularValido()) {
            super.retirar -= c 
        }
    }
    mostar_cuenta(){
        super.mostrar();
        return this.bonificacion;
    }
}

const cuenta2 = new CuentaJoven(["Maria Parra", 40, "229382102A"], 1000, 10);
console.log(cuenta2.esTitularValido());
cuenta2.retirar_dinero(100);
console.log(cuenta2.mostar_cuenta());
