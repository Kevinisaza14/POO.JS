// JS trata a todos sus elementos /tios de datos como objetos.

// Ejemplo array 
const datos = ["texto", 10, true];
datos.length; // propiedad cuando se pone el objeto y la propiedad.
datos.push(); // metodo que genera una accion, primero el objeto luego la accion. luego seguire de ()

// Ejemplo String
const texto = "texto";
// Prop
texto.length // 4
// Metodo
texto.toUpperCase(); // "Hola"

// Objeto Literal. Es una caracteristica propoa de JS que permite crear un objto sin tener que pasar por una instancia.

const pepe = {
    edad: 40,
    altura: 180,
    Pais_origen: "España",
    Profesion: "camarero",
    Estado_civil: "Casado",
    Antecedentes: true,
    // metodos
    correr: function () {
        console.log("Pere está corriendo");
    },
    dormir: function () {
        console.log("Pere está durmiendo");
    }
}

// interactuamos con pepe
// Quiero conocer su edad
console.log(`pepe tiene ${pepe.edad} años`);
console.log(`pepe tiene ${pepe.Estado_civil}`);
// mandamo a dormir a pepe
pepe.dormir();
console.log("-------------");

const User = {
    //Props
    Nombre: "armando",
    Email: "armando@gmail.com",
    password: "123456",
    // metodos
    login: function (email, pass) {
        if (this.Email == email && this.password == pass) {
            return "login Correcto";
        } else {
            return "login incorrecto";
        }
    },
    // set grabar
    // get retornar
    get_username: function () {
        // variable "this" hace referencia a prop o metodo interno del objecto.
        return this.Nombre;
    },
    set_username: function (p) {
        this.password = p;
    }
}
// interactuamos con el objeto user
console.log(User.Email);
User.Email = "armando.lap@gmail.com";
console.log(User.Email);

// puedo crear una nueva prop? si
User.cc = "123123123";
console.log(User);

// login
console.log(User.login ("armando.lap@gmail.com", "123456"));

// Leer nombre
console.log(User.get_username());

console.log("-------------");

// Cambio de contraseña desde dentro del objeto.
User.set_username("388/(%12e1eikansdiasd");
console.log(User);

// Ejercicio. Crea un objeto literal "triangulo" que tenga dos propiedades (catetos). Un método que calcule la hipotenusa, otro que calcule su área y otro que devuelva si es triagunlo es equilatero.

const triangulo = {
    cateto_a: 4,
    cateto_b: 4,
    get_hipotenusa: function () {
        this.hipotenusa = Math.sqrt(Math.pow(this.cateto_a, 2)/* this.cateto_a**2 */ + /* this.cateto_b**2 */Math.pow(this.cateto_b, 2))
        return parseFloat(this.hipotenusa.toFixed(2));
    },
    get_area: function () {
        return (this.cateto_a * this.cateto_b) / 2;
    },
    get_isequilatero: function () {
        return this.cateto_a === this.cateto_b === this.hipotenusa();
    },

}
console.log(triangulo.hipotenusa());
console.log(triangulo.area());
console.log(triangulo.isequilatero());
