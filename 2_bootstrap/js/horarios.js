(function () {
  const datos = window.PowerGymDatos;
  const dia = document.getElementById('filtro-dia');
  const sede = document.getElementById('filtro-local');
  const tipo = document.getElementById('filtro-tipo');
  const tabla = document.getElementById('tabla-horarios');

  datos.dias.forEach(valor => dia.add(new Option(valor, valor)));
  datos.tipos.forEach(valor => tipo.add(new Option(valor, valor)));

  function actualizarSedes() {
    const valor = sede.value;
    const locales = datos.leer('locales');
    sede.options.length = 1;
    locales.forEach(local => sede.add(new Option(local.nombre, local.id)));
    if (locales.some(local => local.id === valor)) sede.value = valor;
  }

  function renderizar() {
    const locales = datos.leer('locales');
    const clases = datos.leer('horarios')
      .filter(clase => (!dia.value || clase.dia === dia.value)
        && (!sede.value || clase.localId === sede.value)
        && (!tipo.value || clase.tipo === tipo.value))
      .sort((a, b) => datos.dias.indexOf(a.dia) - datos.dias.indexOf(b.dia) || a.hora.localeCompare(b.hora));

    tabla.replaceChildren();
    document.getElementById('total-clases').textContent = clases.length === 1 ? '1 clase' : clases.length + ' clases';
    clases.forEach(clase => {
      const local = locales.find(registro => registro.id === clase.localId);
      const fila = tabla.insertRow();
      [clase.dia, clase.hora, clase.nombre, clase.tipo, local?.nombre ?? 'Sede sin asignar'].forEach(valor => {
        fila.insertCell().textContent = valor;
      });
    });

    if (!clases.length) {
      const celda = tabla.insertRow().insertCell();
      celda.colSpan = 5;
      celda.className = 'text-center text-body-secondary py-4';
      celda.textContent = 'No hay clases para los filtros seleccionados.';
    }
  }

  const filtros = document.getElementById('filtros');
  filtros.addEventListener('change', renderizar);
  filtros.addEventListener('reset', () => setTimeout(renderizar));
  window.addEventListener('storage', event => {
    if (event.key === null || event.key === datos.clave('locales') || event.key === datos.clave('horarios')) {
      actualizarSedes();
      renderizar();
    }
  });

  actualizarSedes();
  renderizar();
})();
