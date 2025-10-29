var edad = 17;
if (edad >= 0 && edad <= 18){
    console.log("Eres menor de edad");
} else if (edad > 18) {
    console.log("Eres Mayor de edad");
} else {
    console.log("Edad incorrecta");
}

// swich // se ultiliza cuando sabemos los datos a comparar
let color = "verde";
switch (key) {
    case "rojo":
        console.log("No puedes pasar");
        break;
    case "ambar":
        console.log("Precaucion");
        break;
    case "verde":
        console.log("puedes pasar");
        break;

    default:
        break;
}