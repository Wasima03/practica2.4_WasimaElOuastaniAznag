const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const email = document.getElementById("email");
const ciclo = document.getElementById("ciclo");
const modulos = document.getElementsByName("modulos");
const acepto = document.getElementById("acepto");

const msgEdad = document.getElementById("msgEdad");
const msgEmail = document.getElementById("msgEmail");
const msgCiclo = document.getElementById("msgCiclo");
const msgMods = document.getElementById("msgMods");
const msgAcepto = document.getElementById("msgAcepto");
const resumen = document.getElementById("log")

const btnEnviar = document.getElementById("btnEnviar")
const btnReload = document.getElementById("btnReload");
const btnLimpiar = document.getElementById("btnReset")

function validarEdad(){
 const valor = edad.value;
  if (isNaN(valor) || valor < 16 || valor > 60) {
    msgEdad.textContent = "La edad debe estar entre 16 y 60";
    msgEdad.className = "msg-error";
    return false;
  }
  msgEdad.textContent = "Edad válida";
  msgEdad.className = "msg-ok";
  return true;
  
}

function validarEmail() {
  const valor = email.value.toLowerCase();

  if (
    valor.length < 6 ||
    !valor.includes("@") ||
    !valor.includes(".") ||
    valor.includes("@yahoo.")
  ) {
    msgEmail.textContent = "Email no válido)";
    msgEmail.className = " msg msg-error";
    return false;
  }

  msgEmail.textContent = "Email válido";
  msgEmail.className = "msg msg-ok";
  return true;
}

function validarCiclo() {
  if (ciclo.value === "") {
    msgCiclo.textContent = "Debes seleccionar un ciclo";
    return false;
  }

  msgCiclo.textContent = "";
  return true;
}


function validarCheckboxes() {
  let contador = 0;

  for (let i = 0; i < modulos.length; i++) {
    if (modulos[i].checked) {
      contador++;
    }
  }

  if (contador < 2) {
    msgMods.textContent = "Selecciona al menos 2 módulos";
    return false;
  } else {
    msgMods.textContent = "Módulos válidos";
    return true;
  }
}

for (let i = 0; i < modulos.length; i++) {
  modulos[i].addEventListener("change", validarCheckboxes);
}

function validarAcepto() {
  if (!acepto.checked) {
    msgAcepto.textContent = "Debes aceptar las condiciones";
    msgAcepto.className = "msg error";
    return false;
  }

  msgAcepto.textContent = "";
  return true;
}

function validarEnviar(){
     if (
    !validarEdad() ||
    !validarEmail() ||
    !validarCiclo() ||
    !validarModulos() ||
    !validarAcepto()
  ) {
    alert("Completa todos los campos.");
    return;
  }
  let modSeleccionados = [];
  for (let i = 0; i < modulos.length; i++) {
    if (modulos[i].checked) modSeleccionados.push(modulos[i].value);
  }
    resumen.innerHTML = `
    <h1>Resumen de matrícula</h1>
    <p>Nombre: ${nombre.value}</p>
    <p>Edad: ${edad.value}</p>
    <p>Email: ${email.value}</p>
    <p>Ciclo: ${ciclo.value}</p>
    <p>Módulos: ${modulosSeleccionados.join(", ")}</p>
    <p>Observaciones: ${document.getElementById("obs").value}</p>
  `;
}

function validarRecargar(){
    location.reload();
}

function validarLimpiar(){

  msgEdad.textContent = "";
  msgEmail.textContent = "";
  msgCiclo.textContent = "";
  msgMods.textContent = "";
  msgAcepto.textContent = "";

}


edad.addEventListener("input",validarEdad)
email.addEventListener("input",validarEmail)
ciclo.addEventListener("change",validarCiclo)
acepto.addEventListener("change",validarAcepto)
btnEnviar.addEventListener("submit",validarEnviar)
btnReload.addEventListener("click",validarRecargar)
btnLimpiar.addEventListener("click",validarLimpiar)




