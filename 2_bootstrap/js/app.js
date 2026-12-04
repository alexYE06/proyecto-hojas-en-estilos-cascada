var form = document.getElementById('form-suscripcion');
var msg = document.getElementById('mensaje');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    msg.classList.add('d-none');
    return;
  }
  form.classList.remove('was-validated');
  msg.classList.remove('d-none');
  form.reset();
});
