
const calendario = document.getElementById("calendario");
const botones = document.querySelectorAll(".color");
const significado = document.getElementById("significado");
const botonReiniciar = document.getElementById("reiniciar");

const ventanaNota = document.getElementById("ventana-nota");
const tituloNota = document.getElementById("titulo-nota");
const textoNota = document.getElementById("texto-nota");
const botonCerrarNota = document.getElementById("cerrar-nota");
const botonGuardarNota = document.getElementById("guardar-nota");

let notasGuardadas = JSON.parse(localStorage.getItem("notas365")) || {};
let diaSeleccionado = null;

let diasGuardados = JSON.parse(localStorage.getItem("mis365dias")) || [];
let colorSeleccionado = null;

const significados = {
    "#e74c3c": "Día muy difícil",
    "#f39c12": "Día complicado",
    "#f1c40f": "Día normal",
    "#a8d5a2": "Día bueno",
    "#27864b": "Día excelente"
};

const meses = [
    "Enero", "Febrero", "Marzo",
    "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre",
    "Octubre", "Noviembre", "Diciembre"
];

const nombresDias = ["L", "M", "X", "J", "V", "S", "D"];

let numeroDia = 0;

meses.forEach(function(nombreMes, mes) {
    const contenedorMes = document.createElement("div");
    contenedorMes.classList.add("mes");

    const titulo = document.createElement("h3");
    titulo.textContent = nombreMes;
    contenedorMes.appendChild(titulo);

    const diasMes = document.createElement("div");
    diasMes.classList.add("dias-mes");

    nombresDias.forEach(function(nombre) {
        const encabezado = document.createElement("div");
        encabezado.classList.add("nombre-dia");
        encabezado.textContent = nombre;
        diasMes.appendChild(encabezado);
    });

    const primerDia = new Date(2027, mes, 1).getDay();
    const espacios = (primerDia + 6) % 7;

    for (let i = 0; i < espacios; i++) {
        const espacio = document.createElement("div");
        diasMes.appendChild(espacio);
    }

    const cantidadDias = new Date(2027, mes + 1, 0).getDate();

    for (let dia = 1; dia <= cantidadDias; dia++) {
        const casilla = document.createElement("div");
        casilla.classList.add("dia");

        const indice = numeroDia;

        // Mostrar el número del día y la X si tiene nota
        if (notasGuardadas[indice]) {
            casilla.textContent = dia + " ×";
        } else {
            casilla.textContent = dia;
        }

        // Recuperar el color guardado
        if (diasGuardados[indice]) {
            casilla.style.backgroundColor = diasGuardados[indice];
        }

        casilla.addEventListener("click", function() {
            if (colorSeleccionado !== null) {
                casilla.style.backgroundColor = colorSeleccionado;
                diasGuardados[indice] = colorSeleccionado;

                localStorage.setItem(
                    "mis365dias",
                    JSON.stringify(diasGuardados)
                );

                colorSeleccionado = null;

                botones.forEach(function(b) {
                    b.classList.remove("seleccionado");
                });

            } else {
                diaSeleccionado = indice;

                tituloNota.textContent = "Nota del día " + dia;
                textoNota.value = notasGuardadas[indice] || "";

                ventanaNota.classList.remove("oculto");
            }
        });

        diasMes.appendChild(casilla);
        numeroDia++;
    }

    contenedorMes.appendChild(diasMes);
    calendario.appendChild(contenedorMes);
});

// Seleccionar colores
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

// Reiniciar colores y notas
botonReiniciar.addEventListener("click", function() {
    const confirmar = confirm(
        "¿Seguro que quieres borrar los colores y las notas de los 365 días?"
    );

    if (confirmar) {
        localStorage.removeItem("mis365dias");
        localStorage.removeItem("notas365");
        location.reload();
    }
});

// Guardar notas
botonGuardarNota.addEventListener("click", function() {
    if (diaSeleccionado !== null) {
        const casillas = document.querySelectorAll(".dia");

        if (textoNota.value.trim() !== "") {
            notasGuardadas[diaSeleccionado] = textoNota.value;

            casillas[diaSeleccionado].textContent =
                (diaSeleccionado + 1) + " ×";

        } else {
            delete notasGuardadas[diaSeleccionado];

            casillas[diaSeleccionado].textContent =
                diaSeleccionado + 1;
        }

        localStorage.setItem(
            "notas365",
            JSON.stringify(notasGuardadas)
        );

        ventanaNota.classList.add("oculto");
        diaSeleccionado = null;
    }
});

// Cerrar notas sin guardar
botonCerrarNota.addEventListener("click", function() {
    ventanaNota.classList.add("oculto");
    diaSeleccionado = null;
});

