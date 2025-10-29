// Herencia: Una clase creada mediante herencia (subclase) hereda todas las props. Y metodos de la clase heredada (superclase).

// superclase

class Vehiculo {
    constructor(m,c,a,) {
        this.marca = m;
        this.color = c;
        this.año = a;
    }
    get antiguedad() {
        const date = new Date();
        return date.getFullYear() - this.año;
    }
    set repintado(c) {
        this.color = c;
        console.log("El vehiculo se ha repintado de " + c);
        
    }
}
// sub clase coche
class Coche extends Vehiculo {
    //super: hereda las props de la superclase.
    constructor(m,c,a, n_p) {
        super(m,c,a);
        this.numero_puertas = n_p;
    }
    abrir_maletero() {
        console.log("Maletero abierto!");
    }
}
class Moto extends Vehiculo {
    //super: hereda las props de la superclase.
    constructor(m,c,a) {
        super(m,c,a);
    }
    caballito() {
        console.log("Has hecho caballito");
    }
}

const mi_coche = new Coche("Seat", "rojo", 2006, 5);
mi_coche.abrir_maletero();
console.log(mi_coche.antiguedad);

console.log("------------------------");
const mi_moto = new Moto("Honda", "gris", 2017);
// mi_moto.abrir_maletero(); //TypeError: mi_moto.abrir_maletero is not a function
mi_moto.caballito();
console.log(mi_moto.antiguedad);


// otro ejemplo de Herencia
// Superclase
class Usuario {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    get info() {
        
        return `Nombre: ${this.name}, Email: ${this.email}`;
    }
    login() {
        return `${this.name} ha iniciado sesión`;
    }
}
class Admin extends Usuario {
    constructor(name, email, permisos) {
        super(name, email);
        this.permisos = permisos;
    }
    gestionar_usuarios() {
        return `${this.name} está gestionando permisos: ${this.permisos}`;
    }
}
class SuperAdmin extends Admin {
    constructor(name, email, permisos, nivelAcceso) {
        super(name, email, permisos);
        this.nivelAcceso = nivelAcceso;
    }
    gestionar_sistema() {
        return `${this.name} está gestionando todo el sistema con nivel de acceo: ${this.nivelAcceso}`;
    }
}
// instancias de comprobacion
console.log("------------------------");
const usuario = new Usuario("pepe", "prueba@g.com");
console.log(usuario.info);
console.log(usuario.login());
// Error
// usuario.gestionar_usuarios(); // TypeError: usuario.gestionar_usuarios is not a function

console.log("------------ Admin ------------");
const admin = new Admin("Maria", "prueba2@g.com", ["crear", "editar", "eliminar"]);
console.log(admin.info);
console.log(admin.login());
console.log(admin.gestionar_usuarios());

console.log("-----------SuperAdmin-------------");
const superadmin = new SuperAdmin("Maria", "prueba2@g.com", ["crear", "editar", "eliminar"], "maximo");
console.log(superadmin.info);
console.log(superadmin.login());
console.log(superadmin.gestionar_usuarios());
console.log(superadmin.gestionar_sistema());

console.log("-----------Ejercicio-------------");
class name {
    constructor(parameters) {
        
    }
}

//Ejercicio de herecia. Una superclase y dos subclases.
//super clase
class Animal {
    constructor(nombre, tipo) {
        this.nombre = nombre;
        this.tipo = tipo;
    }
    hacerSonido() {
        console.log(`${this.nombre} hace un sonido.`);
    }
}
// Subclase.
class Perro extends Animal {
    constructor(nombre, tipo, raza) {
        super(nombre, tipo);
        this.raza = raza;
    }
    hacerSonido(){
        console.log(`${this.nombre} dice: ¡Guau!`);
    }
    mostrarRaza(){
        console.log(`La raza de ${this.nombre} es ${this.raza}`);
    }
}
class Gato extends Animal {
    constructor(nombre, tipo, raza, vidas) {
        super(nombre, tipo);
        this.raza = raza;
        this.vidas = vidas;
    }
    hacerSonido(){
        console.log(`${this.nombre} dice: ¡Miau!`);
    }
    mostrarRaza(){
        console.log(`La raza de ${this.nombre} es ${this.raza}`);
    }
}
const mi_perro = new Perro("Rori", "Domestico", "Labrador");
const mi_gato = new Gato("Poma", "Domestico", "Siamés", 6);

mi_perro.hacerSonido();
mi_perro.mostrarRaza();
mi_gato.hacerSonido();
mi_gato.mostrarRaza();