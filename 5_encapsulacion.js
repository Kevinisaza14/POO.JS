// Encapsulamiento: La capacidad de ocultar props/metodos que se consideren o bien privados o innecesarios para la interaccion de un objeto desde el exterior.

class Coche {
    constructor(m,c,a,) {
        this.marca = m;
        this.color = c;
        this.año = a;
        this.nivel_combustible = 0;
    }
    //Metodo que gestiona el repostaje de combustible.
    set repostar(litros) {
        this.nivel_combustible += litros;
        if (this.nivel_combustible >= 100) {
            this.nivel_combustible = 100
            console.log("Depósito lleno");
        }
        else {
            console.log(`Tu depósito tiene ${this.nivel_combustible} litros`);
        };
    }
}

const mi_coche = new Coche("Seat", "rojo", 2006);
console.log(mi_coche);
mi_coche.repostar = (50);
mi_coche.repostar = (55);
console.log(mi_coche.nivel_combustible);

console.log("---------robado---------");

// dejo el coche en el bronx
mi_coche.nivel_combustible = 0;
console.log(mi_coche.nivel_combustible); // Me robaron el combustible

// Podemos encapsular esta propiedad (hacer privada) para que sólamente se pueda acceder desde dentro de la clase.


class Coche_capsu {
    // privada
    #nivel_combustible = 0;
    constructor(m,c,a,) {
        this.marca = m;
        this.color = c;
        this.año = a;
    }
    //Metodo que gestiona el repostaje de combustible.
    set repostar(litros) {
        this.#nivel_combustible += litros;
        if (this.#nivel_combustible >= 100) {
            this.#nivel_combustible = 100
            console.log("Depósito lleno");
        }
        else {
            console.log(`Tu depósito tiene ${this.#nivel_combustible} litros`);
        };
    }
    get deposito() {
        console.log(this.#nivel_combustible);
        
    }
}
console.log("---------coche2---------");
const mi_coche2 = new Coche_capsu("Seat", "roja", 2006);
console.log(mi_coche2);
mi_coche2.repostar = (50);
mi_coche2.repostar = (55);
console.log("------------------");

// dejo el coche en el bronx
// mi_coche2.#nivel_combustible = 0; //No se puede acceder a la propiedad "#nivel_combustible"
//console.log(mi_coche2.#nivel_combustible); // No pueden robar el combustible
mi_coche2.deposito;


// ejemplo nuevo

class Person {
    // private props
    #firstName;
    #lastName;
    #age;

    constructor(firstName, lastName, age) {
        this.#firstName = firstName;
        this.#lastName = lastName;
        this.ageSetMethod = age; // llamando al método setter "ageMethod"
    }

    set ageSetMethod(age) {
        if (age < 0) {
            // lanzamos excepcion de error 
            throw new Error("Error age");
        }
        this.#age = age;
    }
    
    get fullName() {
        return `${this.#firstName} ${this.#lastName}`;
    }
    
    get ageGetMethod() {
        return this.#age;
    }
}

const person1 = new Person("John", "Smith", 24);
console.log(person1.ageGetMethod);

console.log("-----Prueba Privada----");

class Perfil {
    #Logros
    #rango
    constructor(name, logros, rango) {
        this.name = name;
        this.#Logros = logros;
        this.rangosetMethod = rango;
    }
    set rangoSetMethod(rango) {
        if (this.#rango < 0) {
            throw new Error("Error rango");
        }
        this.#rango = rango;
    }
    get rangoGetMethod() {
        return this.#rango;
    }
}
const perfil1 = new Perfil("Kevin", [Carroñero, attack, support], 24);

console.log(perfil1.rangoGetMethod);
