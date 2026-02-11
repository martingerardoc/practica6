/* /* "si" de condicion */
/* /* /* == dos iguales es una comparacion debil */
/* let nombre = prompt("Ingrese su nombre");
if ( nombre === "martin") {
    alert("Bienvenido jefe")
} else if (nombre ==="Mario"){
    alert("Bienvenido Supervisor")
} else{
    alert("Bienvenido y pogase a trabajar")
}  */

/* //Programa que pida el numero de usuario y que identifique si es positivo, negativo o cero

let numero = parseFloat(prompt("Ingrese un numero"));

if(numero ===0) {
    alert("El numero ingresado es igual a cero")
}else if(numero >0){
    alert("El numero es positivo:" + numero)
}
else{
    alert("el numero es negativo: " + numero)
} */


/* ---------------------------------------------------- */

/* let numero = 8

for (let i = 0; i < numero ;  i++) {
    console.log("Tabla del : " + (i+1))

    for (let j = 0; j < numero ;  j++) {
        console.log(`${i+1} x ${j+1} = ${i+1 * (j+1)}`)
    }
} */
/* 
ATM - cajero Automatico

usuario = Funval
contraseña : Progra123


Saldo Inicial = $1000
debe desplegar un menu de opciones como:
Retirar - solo se puede retirar una cantidad menor al saldo actual
Depositar
Ver saldo
Salir

Un bucle que hasta que el usuario no elija la opcion "salir" pueda continuar sugiriendo hacer otras operaciones
*/



let saldo = 1000;
let intentos = 0;
let accesoConcedido = false;

//LOGIN CON 3 INTENTOS
while (intentos < 3 && !accesoConcedido) {

  let nombre = prompt("Ingrese su usuario:");
  let password = prompt("Ingrese su contraseña:");

  if (nombre === "Funval" && password === "Progra123") {
    accesoConcedido = true;
    alert("Bienvenido al sistema señor: " + nombre);

  } else {
    intentos++;
    alert("Usuario o contraseña incorrectos");
  }
}

// Si falló 3 veces
if (!accesoConcedido) {
  alert("Usuario bloqueado por 3 intentos fallidos");
} else {

  // Función retirar
  function retirarDinero() {
    let monto = Number(prompt("Ingrese monto a retirar:"));

    if (isNaN(monto)) {
      alert("Debe ingresar un número válido");

    } else if (monto <= 0) {
      alert("El monto debe ser mayor a 0");

    } else if (monto > saldo) {
      alert("El monto requerido supera el saldo en su cuenta");

    } else {
      saldo -= monto;
      alert("Retiro exitoso de " + monto);
    }
  }

  // Función depositar
  function depositarDinero() {
    let monto = Number(prompt("Ingrese monto a depositar:"));

    if (monto <= 0) {
      alert("El monto debe ser mayor a 0");
    } else {
      saldo += monto;
      alert("Depósito exitoso");
    }
  }

  // Función ver saldo
  function verSaldo() {
    alert("Saldo actual: $" + saldo);
    prompt("Presione Enter para continuar...");
  }

  // Función mostrar menú
  function mostrarMenu() {
    return Number(prompt(`
      1 - Retirar
      2 - Depositar
      3 - Ver saldo
      4 - Salir
    `));
  }

  // MENÚ PRINCIPAL
  for (;;) {
    let opcion = mostrarMenu();

    if (opcion === 1) {
      retirarDinero();

    } else if (opcion === 2) {
      depositarDinero();

    } else if (opcion === 3) {
      verSaldo();

    } else if (opcion === 4) {
      alert("Gracias por usar el sistema");
      break;

    } else {
      alert("Opción inválida");
    }
  }
}