//h1 es título en la parte de index
/*let titulo = document.querySelector('h1');
titulo.innerHTML = 'JUEGO DEL NRO SECRETO' ;

//Subtitulos serian "p"
let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un numero del 1 al 10:';

//Importante, la funcion de function y texto es para algo puntual. Por ej: algo que voy a llamar una sola vez.
function intentoDeUsuario() {
    alert('Click desde el boton')
}

//Si voy a necesitar algo generico, que cada vez que lo llame venga, o que si lo edito en el html no necesito despues venir a cambiar manualmente uso:
/* funcion asignarTextoElemento (elemento, texto)*/

/*funcion asignarTextoElemento (elemento, texto) {
let titulo ->AQUI CAMBIA A ELEMENTO HTML = document.querySelector('h1-> AQUI CAMBIO Y ESCRIBO ELEMENTO');
titulo-> AQUI CAMBIO DE TITULO A ELEMENTO.innerHTML = 'JUEGO DEL NRO SECRETO -> AQUI CAMBIO Y ESCRIBO TEXTO' ;
}*/ // Despues, debo crear una línea donde asignar el texto que yo cambiaria 1 sola vez que es:
// asignarTextoElemento ('h1', 'Juego del número secreto')

/*let numeroSecreto = generarNumeroSecreto();

console.log(numeroSecreto);

function asignarTextoElemento (elemento, texto) {
let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
return;
}

function verificarIntento () {
    let numeroDelUsuario = parseInt(document.getElementById('valorUsuario').value); // la cajita blanca donde el usuario ingresa el nombre se llama input
    console.log(typeof numeroDelUsuario);
    console.log(typeof numeroSecreto);
    console.log(numeroDelUsuario);
    console.log(numeroSecreto);
    console.log(numeroSecreto == numeroDelUsuario);
    return;
}

function generarNumeroSecreto(){
    return Math.floor(Math.random()*10)+1;
}

asignarTextoElemento('h1', 'Juego del número secreto')
asignarTextoElemento("p",'Indicar número del 1 al 10')*/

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