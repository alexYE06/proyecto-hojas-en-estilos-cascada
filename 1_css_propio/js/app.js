var form = document.getElementById('form-suscripcion');
var msg = document.getElementById('mensaje');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  var correo = document.getElementById('correo');
  var valido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo.value.trim());
  msg.className = 'mensaje visible';
  if (valido) {
    msg.style.background = '#1b5e20';
    msg.textContent = '¡Gracias! Te escribiremos pronto a ' + correo.value.trim() + '.';
    form.reset();
  } else {
    msg.style.background = '#b71c1c';
    msg.textContent = 'Ingresa un correo electrónico válido (ejemplo: nombre@dominio.com).';
    correo.focus();
  }
});

(function () {
  var ua = navigator.userAgent, n = 'Otro';
  if (ua.indexOf('Edg/') > -1) n = 'Microsoft Edge (Blink)';
  else if (ua.indexOf('Firefox/') > -1) n = 'Mozilla Firefox (Gecko)';
  else if (ua.indexOf('Chrome/') > -1) n = 'Google Chrome (Blink)';
  else if (ua.indexOf('Safari/') > -1) n = 'Safari (WebKit)';
  document.getElementById('navegador').textContent = 'Navegador: ' + n;
})();
