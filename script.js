let pantalla = document.getElementById("pantalla");

function agregarNumero(num) {
    // Evita letras o símbolos no válidos (solo números y punto)
    if (/^[0-9.]$/.test(num)) {
        pantalla.value += num;
    }
}

function agregarOperacion(op) {
    // Evita operadores duplicados consecutivos
    if (pantalla.value !== "" && !/[+\-*/]$/.test(pantalla.value)) {
        pantalla.value += op;
    }
}

function limpiar() {
    pantalla.value = "";
}

function borrar() {
    pantalla.value = pantalla.value.slice(0, -1);
}

function calcular() {
    try {
        // Validar división por cero
        if (pantalla.value.includes("/0")) {
            alert("Error: no se puede dividir entre cero");
            return;
        }

        // Evalúa la operación
        pantalla.value = eval(pantalla.value);
    } catch (error) {
        alert("Operación inválida");
        pantalla.value = "";
    }
}
