/* 

La computdora

Regas
- Piedra Vence a ijeras
- tijeras vence a papel
- Papel vence  piedra

äsps para implementar:
- Definir las opciones del jugador.
- Generar una opcion aleaoria para la cmptadora.
- Comparar stas opcions y deerminar el ganador.
- Mostrar el resultado

Estructuras a utilizar:

- Variables
- Generacion de n nmero aleatorio (Math.random)
- Operadores lgicos
- Concatenacion de cadenas (Strings)
- Plantillas literales (Template string)
- Complementaios




*/

// 1. Variales del jugador
const opcionJugador = prompt("¡para jugar escribe: piedra, papel o tijera!") ; // pedra, papel, tijera

// 2. opcion de la computadora
const numeroAleatorio = Math.random(); // genera un numreo aleatorio entre 0 y 1

let opcionComputadora;

//.3 condicional - Asignamos opcion segn el numero aleatorio.
if (numeroAleatorio < 0.33){
    opcionComputadora = "piedra";
} else if (numeroAleatorio < 0.66) {
    opcionComputadora = "papel";
} else{
    opcionComputadora = "tijera"
}

console.log(opcionComputadora)

// .4 Mostrar las elecciones

console.log("💣piedra, 📃papel o ✂ tijera")
console.log("Tu eleccion es: " + opcionJugador)
console.log("La compu eligio: " + opcionComputadora)
console.log("--------------------------------")

// Determinar el ganador a partir de condicionales
let resultado;

if(opcionJugador === opcionComputadora){
resultado = `🤝 ¡Empate! ambos eligieron ${opcionJugador}`;
} else if (opcionJugador === "piedra" && opcionComputadora === "tijera"){
resultado = `🎉 ganaste piedra vence tjera` ;
} else if (opcionJugador === "papel" && opcionComputadora === "piedra"){
resultado = `🎉ganaste papel vence piedra` ;
} else if (opcionJugador === "tijera" && opcionComputadora === "papel"){
resultado = `🎉 ganaste tijera vence papel` ;
} else {
resultado = " ¡Perdiste! la compu te gano. (juas juas juas)"
}

// 6. Mostramos el resultado

console.log(resultado)

