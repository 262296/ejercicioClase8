// Solicita al usuario que ingrese dos números
let numero1 = prompt("Ingresa el primer número:");
let numero2 = prompt("Ingresa el segundo número:");

// Convierte las entradas a números usando parseFloat
numero1 = parseFloat(numero1);
numero2 = parseFloat(numero2);

// Suma ambos números
let suma = numero1 + numero2;

// Muestra el resultado de la suma
console.log("La suma de " + numero1 + " y " + numero2 + " es " + suma);