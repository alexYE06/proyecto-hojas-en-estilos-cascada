document.addEventListener('DOMContentLoaded', function () {
  M.AutoInit();

  document.querySelectorAll('.modal-trigger[data-servicio]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('modal-titulo').textContent = 'Reservar: ' + btn.getAttribute('data-servicio');
    });
  });

  var form = document.getElementById('form-suscripcion');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var correo = document.getElementById('correo');
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo.value.trim());
    if (ok) {
      M.toast({ html: '¡Gracias! Te escribiremos pronto.', classes: 'green darken-2' });
      form.reset();
      M.updateTextFields();
    } else {
      correo.classList.add('invalid');
      M.toast({ html: 'Ingresa un correo electrónico válido.', classes: 'red darken-3' });
      correo.focus();
    }
  });
});
