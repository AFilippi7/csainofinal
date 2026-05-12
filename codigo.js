
function validar() {

    var usu = document.getElementById("usuario").value;
    var clave = document.getElementById("clave").value;
    var saldo = document.getElementById("saldo").value;
    if (usu == "agustin" && clave == "1234") {
    } else {
        alert("Are you crazy?? No te conozco, no podes entrar");
        return;
    }
    if (saldo > 0) {
        alert("bienvenido " + usu + " has cargado un monto de " + saldo + " dolares");
        localStorage.setItem("saldo", saldo);
        window.location.href = "./sistema.html";
    } else {
        alert("Saldo no cargado o invalido, por favor ingrese un saldo válido");
    }
}

//funcion limpiar
function limpiar() {
    document.getElementById("usuario").value = "";
    document.getElementById("clave").value = "";
    document.getElementById("saldo").value = "";
}
// funcion tragamonedas
const simbolos = ['🍒', '🍋', '🔔', '💎', '7️⃣'];

function girar() {
  var apuesta = parseInt(document.getElementById("apuesta").value);
  if (isNaN(apuesta) || apuesta <= 0) {
    alert("Por favor, ingresa una apuesta válida.");
    return;
  }
  var saldoActual = parseInt(document.getElementById("saldo").textContent);
  if (apuesta > saldoActual) {
    alert("No tienes suficiente saldo para esa apuesta.");
    return;
  }
  // Restar la apuesta del saldo
  saldoActual -= apuesta;
  actualizarSaldo(saldoActual);

  // Generamos tres índices aleatorios
  const r1 = simbolos[Math.floor(Math.random() * simbolos.length)];
  const r2 = simbolos[Math.floor(Math.random() * simbolos.length)];
  const r3 = simbolos[Math.floor(Math.random() * simbolos.length)];

  // Actualizamos el HTML
  document.getElementById('slot1').innerText = r1;
  document.getElementById('slot2').innerText = r2;
  document.getElementById('slot3').innerText = r3;

  // Verificamos si ganó
  const mensaje = document.getElementById('resultado');
  if (r1 === r2 && r2 === r3) {
    var premio = apuesta * 10;
    saldoActual += premio;
    actualizarSaldo(saldoActual);
    mensaje.innerText = "¡GANASTE EL JACKPOT! 🎉 Has ganado " + premio + " dólares.";
  } else {
    mensaje.innerText = "Sigue intentando...";
  }
}


function actualizarSaldo(saldo) {
    if (isNaN(saldo) || saldo < 0) {
        saldo = 0;
    }
    localStorage.setItem("saldo", saldo);
    var saldoElem = document.getElementById("saldo");
    if (saldoElem) {
        saldoElem.textContent = saldo;
    }
    var saldoRuletaElem = document.getElementById("saldoRuleta");
    if (saldoRuletaElem) {
        saldoRuletaElem.textContent = saldo;
    }
    var saldoRetiroElem = document.getElementById("saldoRetiro");
    if (saldoRetiroElem) {
        saldoRetiroElem.textContent = saldo;
    }
}

function cargarSaldo() {
    var saldo = parseInt(localStorage.getItem("saldo"), 10);
    if (isNaN(saldo) || saldo < 0) {
        saldo = 0;
    }
    actualizarSaldo(saldo);
}

function cargarSaldoRetiro() {
    var saldo = parseInt(localStorage.getItem("saldo"), 10);
    if (isNaN(saldo) || saldo < 0) {
        saldo = 0;
    }
    actualizarSaldo(saldo);
}

function girarRuleta() {
    var nu = document.getElementById("numero").value.trim();
    var doce = document.getElementById("docenas").value;
    var co = document.getElementById("colores").value;
    var pa = document.getElementById("pares").value;
    var resultadoFisico = Math.floor(Math.random() * 37);
    var dineroActual = parseInt(document.getElementById("saldoRuleta").textContent, 10) || 0;
    var dineroApostado = parseInt(document.getElementById("apuesta2").value, 10);

    if (isNaN(dineroApostado) || dineroApostado <= 0) {
        alert("Por favor, ingresa una apuesta válida.");
        return;
    }

    if (dineroApostado > dineroActual) {
        alert("No tienes suficiente saldo para esa apuesta.");
        return;
    }

    dineroActual -= dineroApostado;

    var colorReal = "";
    if (resultadoFisico === 0) {
        colorReal = "3"; // Verde
    } else {
        var rojos = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
        colorReal = rojos.includes(resultadoFisico) ? "1" : "2";
    }

    var docenaReal = resultadoFisico === 0 ? 0 : Math.ceil(resultadoFisico / 12);
    var paridadReal = resultadoFisico === 0 ? "0" : ((resultadoFisico % 2 === 0) ? "1" : "2");

    var mensajes = [];
    mensajes.push("Salió el número: " + resultadoFisico);

    var totalPremio = 0;
    var numeroApostado = parseInt(nu, 10);

    if (!isNaN(numeroApostado) && nu !== "") {
        if (numeroApostado === resultadoFisico) {
            totalPremio += dineroApostado * 35;
            mensajes.push("¡Ganaste por número pleno! Premio: " + (dineroApostado * 35) + " dólares.");
        }
    }

    if (resultadoFisico !== 0 && doce == docenaReal) {
        totalPremio += dineroApostado * 3;
        mensajes.push("¡Acertaste la docena! Premio: " + (dineroApostado * 3) + " dólares.");
    }

    if (co == colorReal) {
        totalPremio += dineroApostado * 2;
        mensajes.push("¡Acertaste el color! Premio: " + (dineroApostado * 2) + " dólares.");
    }

    if (resultadoFisico !== 0 && pa == paridadReal) {
        totalPremio += dineroApostado * 2;
        mensajes.push("¡Acertaste par/impar! Premio: " + (dineroApostado * 2) + " dólares.");
    }

    if (totalPremio > 0) {
        dineroActual += totalPremio;
        mensajes.push("Saldo final: " + dineroActual + " dólares.");
    } else {
        mensajes.push("No ganaste esta vez. Sigue intentándolo.");
    }

    actualizarSaldo(dineroActual);
    document.getElementById("resultado4").innerHTML = mensajes.join("<br>");
}

function confirmarRetiro() {
    var nombre = document.getElementById("nombreRetiro").value.trim();
    var apellido = document.getElementById("apellidoRetiro").value.trim();
    var edad = parseInt(document.getElementById("edadRetiro").value, 10);
    var email = document.getElementById("emailRetiro").value.trim();
    var alias = document.getElementById("aliasRetiro").value.trim();
    var monto = parseInt(document.getElementById("montoRetiro").value, 10);
    var saldoActual = parseInt(localStorage.getItem("saldo"), 10) || 0;

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Por favor, ingrese un email válido.");
        return;
    }

    if (!nombre || !apellido || isNaN(edad) || !email || !alias || isNaN(monto)) {
        alert("Por favor, complete todos los campos.");
        return;
    }

    if (edad < 18) {
        alert("Debe ser mayor de 18 años para retirar dinero.");
        return;
    }

    if (monto <= 0) {
        alert("El monto debe ser mayor a 0.");
        return;
    }

    if (monto > saldoActual) {
        alert("No tienes suficiente saldo para este retiro.");
        return;
    }

    // Procesar el retiro
    var nuevoSaldo = saldoActual - monto;
    actualizarSaldo(nuevoSaldo);

    alert("Retiro confirmado. Monto retirado: " + monto + " dólares. Saldo restante: " + nuevoSaldo + " dólares.");
    // Limpiar el formulario
    document.getElementById("formRetiro").reset();
}

function retirarDinero() {
    window.location.href = "./retiro.html";
}


