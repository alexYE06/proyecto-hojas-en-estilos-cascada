var form = document.getElementById('form-suscripcion');
var msg = document.getElementById('mensaje');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  var correo = document.getElementById('correo');
  var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo.value.trim());
  msg.classList.remove('hidden', 'bg-green-700', 'bg-red-800');
  if (ok) {
    msg.classList.add('bg-green-700');
    msg.textContent = '¡Gracias! Te escribiremos pronto a ' + correo.value.trim() + '.';
    form.reset();
  } else {
    msg.classList.add('bg-red-800');
    msg.textContent = 'Ingresa un correo electrónico válido (ejemplo: nombre@dominio.com).';
    correo.focus();
  }
});
