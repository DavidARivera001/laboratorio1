// Pedir datos al usuario
let dia = parseInt(prompt("Ingresa tu día de nacimiento (1-31):"));
let mes = parseInt(prompt("Ingresa tu mes de nacimiento (1-12):"));

let signo = "";

// Determinar signo zodiacal
if ((mes == 3 && dia >= 21) || (mes == 4 && dia <= 19)) {
    signo = "Aries";
} else if ((mes == 4 && dia >= 20) || (mes == 5 && dia <= 20)) {
    signo = "Tauro";
} else if ((mes == 5 && dia >= 21) || (mes == 6 && dia <= 20)) {
    signo = "Géminis";
} else if ((mes == 6 && dia >= 21) || (mes == 7 && dia <= 22)) {
    signo = "Cáncer";
} else if ((mes == 7 && dia >= 23) || (mes == 8 && dia <= 22)) {
    signo = "Leo";
} else if ((mes == 8 && dia >= 23) || (mes == 9 && dia <= 22)) {
    signo = "Virgo";
} else if ((mes == 9 && dia >= 23) || (mes == 10 && dia <= 22)) {
    signo = "Libra";
} else if ((mes == 10 && dia >= 23) || (mes == 11 && dia <= 21)) {
    signo = "Escorpio";
} else if ((mes == 11 && dia >= 22) || (mes == 12 && dia <= 21)) {
    signo = "Sagitario";
} else if ((mes == 12 && dia >= 22) || (mes == 1 && dia <= 19)) {
    signo = "Capricornio";
} else if ((mes == 1 && dia >= 20) || (mes == 2 && dia <= 18)) {
    signo = "Acuario";
} else if ((mes == 2 && dia >= 19) || (mes == 3 && dia <= 20)) {
    signo = "Piscis";
} else {
    signo = "Fecha inválida";
}

// Mostrar resultado
alert("Tu signo zodiacal es: " + signo);
//-----------------------------------------------------------------------------

// Número que piensa el programa (1 a 10)
let numeroPensado = Math.floor(Math.random() * 10) + 1;

// Número que ingresa el usuario
let numeroUsuario = parseInt(prompt("Ingresa un número del 1 al 10:"));

// Qué cree el usuario
let opcion = prompt(
    "¿Crees que el número que pensé es:\n" +
    "1 - Igual\n" +
    "2 - Mayor\n" +
    "3 - Menor"
);

let resultado = "";

// Comparación lógica
if (opcion == "1") {
    if (numeroPensado == numeroUsuario) {
        resultado = "¡Correcto! Es igual.";
    } else {
        resultado = "Incorrecto. No es igual.";
    }
} else if (opcion == "2") {
    if (numeroPensado > numeroUsuario) {
        resultado = "¡Correcto! Es mayor.";
    } else {
        resultado = "Incorrecto. No es mayor.";
    }
} else if (opcion == "3") {
    if (numeroPensado < numeroUsuario) {
        resultado = "¡Correcto! Es menor.";
    } else {
        resultado = "Incorrecto. No es menor.";
    }
} else {
    resultado = "Opción inválida.";
}

// Mostrar resultado
alert(
    "Número que ingresaste: " + numeroUsuario +
    "\nNúmero pensado por el programa: " + numeroPensado +
    "\n" + resultado
);
