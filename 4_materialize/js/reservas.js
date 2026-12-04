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
      vacio.className = 'collection-item grey darken-3 grey-text';
      vacio.textContent = 'No tienes reservas aún.';
      listaEl.appendChild(vacio);
      return;
    }
    reservas.forEach(function (r, idx) {
      var li = document.createElement('li');
      li.className = 'collection-item grey darken-3 white-text';
      li.style.display = 'flex';
      li.style.justifyContent = 'space-between';
      li.style.alignItems = 'center';
      var info = document.createElement('div');
      info.innerHTML = '<strong class="red-text text-accent-3">' + r.clase + '</strong><br><small>' + r.nombre + ' · ' + r.dia + ' ' + r.hora + '</small>';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-small red darken-3';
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

  document.addEventListener('DOMContentLoaded', function () {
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
        M.toast({ html: 'Clase reservada con éxito.', classes: 'green darken-2' });
        renderizarReservas();
      });
    }

    var btnArriba = document.getElementById('btn-arriba');
    if (btnArriba) {
      var contenedor = btnArriba.closest('.fixed-action-btn');
      function actualizarBotonArriba() {
        contenedor.classList.toggle('hide', window.scrollY <= 300);
      }
      window.addEventListener('scroll', actualizarBotonArriba);
      actualizarBotonArriba();
      btnArriba.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    renderizarReservas();
  });
})();
