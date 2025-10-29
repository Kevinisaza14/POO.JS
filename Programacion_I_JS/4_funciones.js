// Funciones convencionales
function sumar(a,b) {
    return a+b;
}
console.log(sumar(2,3));
// Funciones flecha: Otra manera de definir funcionaes (mas declarativas)
const sumar2 = (a,b) => a+b;
console.log(sumar2(2,3));

// realizar un script que retorne el nombre aleatorio de un compañero de clase el cual pagara la merienda.
function ruleta(){
    const nombres = ["Miguel", "Franyo", "Ignasi", "Antonio", "Pedro", "Albert", "Gisele", "Kevin", "Jimena", "Sergio"];
    /* let azar = Math.random();
    azar = (Math.floor(azar * nombres.length) + 1); */
    return nombres[Math.floor(Math.random()*nombres.length)]
    /* if (azar > 9) {
        azar = (Math.floor(azar * nombres.length) - 1);
        console.log(azar);
        return nombres[azar];
    } else {
        console.log(azar);
        return nombres[azar];
    } */
}
console.log(ruleta());

// repetir con funcion flecha

const ruleta_flecha = () => {
    const nombres = ["Miguel", "Franyo", "Ignasi", "Antonio", "Pedro", "Albert", "Gisele", "Kevin", "Jimena", "Sergio"];
    /* let azar = Math.random();
    azar = (Math.floor(azar * nombres.length) + 1); */
    return nombres[Math.floor(Math.random()*nombres.length)]
    /* if (azar > 9) {
        azar = (Math.floor(azar * nombres.length) - 1);
        console.log(azar);
        return nombres[azar];
    } else {
        console.log(azar);
        return nombres[azar];
    } */
}
console.log(ruleta_flecha());
