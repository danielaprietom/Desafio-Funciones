//DESAFIO

function saludo() {
    console.log("Hola Mundo!");
saludo()
}

function nombreUsuario (nombre){
   console.log('hola, ', nombre)
}
nombreUsuario("Daniela");

function calcularDoble(numero) {
    return numero *2;
}

let resultadoDoble= calcularDoble(7)
console.log("", resultadoDoble)

function calcularPromedio (a,b,c) {
return (a + b + c) /3;
}
let promedio3Numeros = calcularPromedio(2, 3, 4)
console.log("", promedio3Numeros)

function conocerMayor (a, b) {
    return (a > b ? a:b)
}
let conocerMayorNumeros = conocerMayor(4, 10)
console.log("", conocerMayorNumeros)

function numeroParametro(numero) {
    return (numero * numero)
}

let resultadoParametro = numeroParametro(5)

console.log("", resultadoParametro)
