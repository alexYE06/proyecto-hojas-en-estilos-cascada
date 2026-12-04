(function () {
  var STORAGE_KEY = 'powergym_reservas';

  function cargarReservas() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function guardarReservas(lista) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  }

  function renderizarReservas() {
    var listaEl = document.getElementById('lista-reservas');
    if (!listaEl) return;
    var reservas = cargarReservas();
    listaEl.innerHTML = '';
    if (reservas.length === 0) {
      var vacio = document.createElement('li');
      vacio.className = 'list-group-item bg-dark text-secondary border-secondary';
      vacio.textContent = 'No tienes reservas aún.';
      listaEl.appendChild(vacio);
      return;
    }
    reservas.forEach(function (r, idx) {
      var li = document.createElement('li');
      li.className = 'list-group-item bg-dark text-white border-secondary d-flex justify-content-between align-items-center';
      var info = document.createElement('div');
      info.innerHTML = '<strong class="text-danger">' + r.clase + '</strong><br><small>' + r.nombre + ' · ' + r.dia + ' ' + r.hora + '</small>';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm btn-outline-danger';
      btn.textContent = '✕';
      btn.addEventListener('click', function () {
        var actuales = cargarReservas();
        actuales.splice(idx, 1);
        guardarReservas(actuales);
        renderizarReservas();
      });
      li.appendChild(info);
      li.appendChild(btn);
      listaEl.appendChild(li);
    });
  }

  var formReserva = document.getElementById('form-reserva');
  if (formReserva) {
    formReserva.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = document.getElementById('reserva-nombre').value.trim();
      var clase = document.getElementById('reserva-clase').value;
      var dia = document.getElementById('reserva-dia').value;
      var hora = document.getElementById('reserva-hora').value;
      if (!nombre) return;
      var reservas = cargarReservas();
      reservas.push({ nombre: nombre, clase: clase, dia: dia, hora: hora });
      guardarReservas(reservas);
      formReserva.reset();
      renderizarReservas();
    });
  }

  var btnArriba = document.getElementById('btn-arriba');
  if (btnArriba) {
    window.addEventListener('scroll', function () {
      btnArriba.classList.toggle('d-none', window.scrollY <= 300);
    });
    btnArriba.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  renderizarReservas();
})();
