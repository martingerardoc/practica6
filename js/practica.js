// Ejersicio 1 Calculadora de promedio
let nota1 = parseFloat(prompt("Ingrese la primera nota (0-100):"));
let nota2 = parseFloat(prompt("Ingrese la segunda nota (0-100):"));
let nota3 = parseFloat(prompt("Ingrese la tercera nota (0-100):"));
let nota4 = parseFloat(prompt("Ingrese la cuarta nota (0-100):"));


let promedio = (nota1 + nota2 + nota3 + nota4) / 4;

alert("El promedio es: " + promedio);

if (promedio >= 90) {
    alert("Rendimiento: Excelente");
} else if (promedio >= 75) {
    alert("Rendimiento: Bueno");
} else if (promedio >= 60) {
    alert("Rendimiento: Regular");
} else {
    alert("Rendimiento: Insuficiente");
}

/* ------------------------------------------------------------ */

// Calculadora de Tarifa de Transporte
let precioBase = 100;

let edad = parseFloat(prompt("Ingrese su edad:"));
let estudiante = prompt("¿Es estudiante? (sí o no)").toLowerCase();
let distancia = parseFloat(prompt("Ingrese la distancia en kilómetros:"));

let total = precioBase * distancia;


if (edad < 18) {
    total = total * 0.50; // 50%
} else if (edad > 60) {
    total = total * 0.40; // 40%
} else if (estudiante === "sí" || estudiante === "si") {
    total = total * 0.75; // 75%
}

// Recargo por distancia mayor a 30 km
if (distancia > 30) {
    total = total * 1.10; // 10% adicional
}
alert("El costo final del viaje es: $" + total);