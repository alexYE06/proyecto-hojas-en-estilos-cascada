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
      vacio.className = 'text-neutral-400 text-sm';
      vacio.textContent = 'No tienes reservas aún.';
      listaEl.appendChild(vacio);
      return;
    }
    reservas.forEach(function (r, idx) {
      var li = document.createElement('li');
      li.className = 'bg-neutral-800 border-l-4 border-red-600 p-3 rounded flex justify-between items-center gap-2 text-sm';
      var info = document.createElement('div');
      info.innerHTML = '<strong class="text-red-500">' + r.clase + '</strong><br><span class="text-neutral-300">' + r.nombre + ' · ' + r.dia + ' ' + r.hora + '</span>';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bg-red-700 hover:bg-red-600 text-white px-2 py-1 rounded text-xs cursor-pointer';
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

  var btnAbrir = document.getElementById('btn-abrir-drawer');
  var btnCerrar = document.getElementById('btn-cerrar-drawer');
  var drawer = document.getElementById('drawer-reservas');
  var backdrop = document.getElementById('drawer-backdrop');

  function abrirDrawer() {
    drawer.classList.remove('translate-x-full');
    backdrop.classList.remove('hidden');
  }

  function cerrarDrawer() {
    drawer.classList.add('translate-x-full');
    backdrop.classList.add('hidden');
  }

  if (btnAbrir) btnAbrir.addEventListener('click', abrirDrawer);
  if (btnCerrar) btnCerrar.addEventListener('click', cerrarDrawer);
  if (backdrop) backdrop.addEventListener('click', cerrarDrawer);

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
      btnArriba.classList.toggle('hidden', window.scrollY <= 300);
    });
    btnArriba.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  renderizarReservas();
})();
