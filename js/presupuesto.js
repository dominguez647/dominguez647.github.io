// Referencias
const form = document.getElementById("formRegistro");
const nombre = document.getElementById("nombre");
const apellido = document.getElementById("apellido");
const telefono = document.getElementById("telefono");
const correo = document.getElementById("correo");
const producto = document.getElementById("producto");
const plazo = document.getElementById("plazo");
const extras = document.querySelectorAll(".extra");
const presupuesto = document.getElementById("presupuesto");
const condiciones = document.getElementById("condiciones");

// Calcular presupuesto dinámico
function calcularPresupuesto() {
  let total = 0;

  if (producto.value) total += parseInt(producto.value);

  extras.forEach(extra => {
    if (extra.checked && extra.value) total += parseInt(extra.value);
  });

  if (plazo.value && parseInt(plazo.value) <= 3) total *= 0.9;

  presupuesto.value = total + " €";
}

producto.addEventListener("change", calcularPresupuesto);
plazo.addEventListener("input", calcularPresupuesto);
extras.forEach(extra => extra.addEventListener("change", calcularPresupuesto));

// Validación al enviar
form.addEventListener("submit", function(e) {
  e.preventDefault();
  let valido = true;

  // Validar nombre y apellido (mínimo 3 caracteres)
  if (nombre.value.trim().length < 3) {
    document.getElementById("errorNombre").textContent = "El nombre debe tener al menos 3 caracteres.";
    valido = false;
  } else {
    document.getElementById("errorNombre").textContent = "";
  }

  if (apellido.value.trim().length < 3) {
    document.getElementById("errorApellido").textContent = "El apellido debe tener al menos 3 caracteres.";
    valido = false;
  } else {
    document.getElementById("errorApellido").textContent = "";
  }

  // Validar teléfono (9 dígitos)
  const regexTel = /^[0-9]{9}$/;
  if (!regexTel.test(telefono.value.trim())) {
    document.getElementById("errorTelefono").textContent = "El teléfono debe tener 9 dígitos numéricos.";
    valido = false;
  } else {
    document.getElementById("errorTelefono").textContent = "";
  }

  // Validar correo
  const regexCorreo = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
  if (!regexCorreo.test(correo.value.trim())) {
    document.getElementById("errorCorreo").textContent = "Ingrese un correo válido (ej: usuario@dominio.com).";
    valido = false;
  } else {
    document.getElementById("errorCorreo").textContent = "";
  }

  // Validar producto, plazo y condiciones
  if (!producto.value || !plazo.value || !condiciones.checked) {
    alert("⚠️ Complete todos los campos y acepte las condiciones.");
    valido = false;
  }

  // Enviar si todo es válido
  if (valido) {
    alert("✅ Formulario enviado correctamente.");
    form.submit();
  }
});