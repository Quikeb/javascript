/*  Switch

Es una sentencia que siliza para realizar diferenctes acciones segun distintas condiciones.

Se sule usar como forma alternativa a miliplessentencias if-else cuando se se tiene una sola variable que oede tomar distintos valores.

Sintaxis

Switch
    //caso segun comparen

    Case valor1:
        // el codifo a ejecutar
        break;

    case valor2:
        // el codigo a ejecutar
        break;

    Case valor3:
        // el cdigo a ejecutar
        break;
        default
          // Este codigo e ejecuta si la expresion no coincide con ningun caso.
         Break; // esto es opcional

*/


//variable a evaluar
let licenciatura = prompt("escribe la licenciatura que te interesa: television, diseño consultoria"); // television, diseño consultoria

switch(licenciatura){
    case "televisión":
        console.log("📺 haz elegido la licensiatura de Televisión, ¡Que mal por ti!");
        break;
    case "diseño"
        console.log("🎨 haz elegido la licensiatura de diseño, ¡eso es asombroso!"); 
        break;
    case "consultoria"
        console.log("👚 haz elegido la licensiatura de consultoria, ¡pues ya que!");
        break;
    default:
        console.log("¡👽 estas loquitx!")
        break;
} 