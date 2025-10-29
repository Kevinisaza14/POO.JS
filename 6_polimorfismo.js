// - Polimorfismo: La manera de que diferentes clases pueden definir la misma prop. ó método. 
// Permite que las clases compartan el mismo nombre de método, pero que cada uno de ellos tenga un comportamiento diferente. Reduce la duplicacion de codigo, y hace que el código sea más mantenible. 
class Animal {
    hacerSonido() {
        console.log("Sonido genérico");
    }
}
class Gato extends Animal {
    hacerSonido() {
        console.log("Miau!");
    }
}
class Perro extends Animal {
    hacerSonido() {
        console.log("Guau!");
    }
}

const animales = [new Animal, new Gato, new Perro];
for (let i = 0; i < animales.length; i++) {
    animales[i].hacerSonido();
}
animales.forEach(animal => {
    animal.hacerSonido();
});