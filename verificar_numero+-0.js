// Solicita al usuario que ingrese un número
let numero = prompt("Ingresa un número:");

// Convierte la entrada a número usando parseFloat
numero = parseFloat(numero);

// Verifica si el número es positivo, negativo o cero
if (numero > 0) {
    console.log("El número es positivo.");
} else if (numero < 0) {
    console.log("El número es negativo.");
} else {
    console.log("El número es cero.");
}