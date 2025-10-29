// validaciones de datos (devuelve false si no esta validado y true si lo está)
function clientValidator(userJSON, method) {
    switch (method) {
        case "post":
            if (!userJSON.id || !userJSON.email) {
                return false;
            }
        case "put":
            if (!userJSON.email) {
                return false;
            }

        return true;
    }
}

module.exports = clientValidator;
// pruebas