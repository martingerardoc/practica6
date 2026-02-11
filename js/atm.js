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
    let monto = parseFloat(prompt("Ingrese monto a retirar:"));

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
    let monto = parseFloat(prompt("Ingrese monto a depositar:"));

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
    return parseFloat(prompt(`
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