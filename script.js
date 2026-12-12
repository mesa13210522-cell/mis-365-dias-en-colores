
const cuadricula = document.getElementById("cuadricula");
const botones = document.querySelectorAll(".color");
const significado = document.getElementById("significado");

let colorSeleccionado = null;

// Recuperar los colores guardados
let diasGuardados = JSON.parse(localStorage.getItem("mis365dias")) || [];

const significados = {
    "#e74c3c": "Día muy difícil",
    "#f39c12": "Día complicado",
    "#f1c40f": "Día normal",
    "#a8d5a2": "Día bueno",
    "#27864b": "Día excelente"
};

// Crear los 365 cuadrados
for (let i = 0; i < 365; i++) {
    const cuadrado = document.createElement("div");

    cuadrado.classList.add("cuadrado");

    // Recuperar el color de este día
    if (diasGuardados[i]) {
        cuadrado.style.backgroundColor = diasGuardados[i];
    }

    // Cambiar el color al pulsar
    cuadrado.addEventListener("click", function() {
        if (colorSeleccionado !== null) {
            cuadrado.style.backgroundColor = colorSeleccionado;

            diasGuardados[i] = colorSeleccionado;

            // Guardar todos los colores
            localStorage.setItem(
                "mis365dias",
                JSON.stringify(diasGuardados)
            );
        }
    });

    cuadricula.appendChild(cuadrado);
}

// Seleccionar un color
botones.forEach(function(boton) {
    boton.addEventListener("click", function() {
        colorSeleccionado = boton.dataset.color;

        significado.textContent = significados[colorSeleccionado];

        botones.forEach(function(b) {
            b.classList.remove("seleccionado");
        });

        boton.classList.add("seleccionado");
    });
});
const botonReiniciar = document.getElementById("reiniciar");

botonReiniciar.addEventListener("click", function() {
    const confirmar = confirm("¿Seguro que quieres borrar los colores de los 365 días?");

    if (confirmar) {
        localStorage.removeItem("mis365dias");
        location.reload();
    }
});