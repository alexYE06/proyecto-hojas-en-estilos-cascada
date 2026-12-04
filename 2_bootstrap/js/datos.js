(function () {
  const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const tipos = ['Musculación', 'Cardio', 'Funcional'];
  const iniciales = {
    planes: [
      { id: 'basico', nombre: 'Plan Básico', precio: 'S/ 89 / mes', descripcion: 'Acceso a la sala de musculación.', activo: true },
      { id: 'pro', nombre: 'Plan Pro', precio: 'S/ 129 / mes', descripcion: 'Sala de musculación y clases grupales.', activo: true, popular: true },
      { id: 'vip', nombre: 'Plan VIP', precio: 'S/ 199 / mes', descripcion: 'Clases grupales y asesoría personalizada.', activo: true }
    ],
    locales: [
      { id: 'lince', nombre: 'Lince', direccion: 'Av. Arequipa 1234, Lince', horario: 'Lun–Vie 05:00–23:00', servicios: 'Pesas, cardio y funcional' },
      { id: 'surco', nombre: 'Surco', direccion: 'Av. Caminos del Inca 840, Surco', horario: 'Lun–Vie 06:00–22:00', servicios: 'Cardio y entrenamiento funcional' }
    ],
    horarios: [
      { id: 'clase-1', nombre: 'Fuerza de cuerpo completo', tipo: tipos[0], dia: dias[0], localId: 'lince', hora: '07:00' },
      { id: 'clase-2', nombre: 'Bici bajo techo', tipo: tipos[1], dia: dias[1], localId: 'surco', hora: '18:00' },
      { id: 'clase-3', nombre: 'Circuito funcional', tipo: tipos[2], dia: dias[2], localId: 'lince', hora: '19:00' },
      { id: 'clase-4', nombre: 'Fuerza de tren superior', tipo: tipos[0], dia: dias[3], localId: 'lince', hora: '08:00' },
      { id: 'clase-5', nombre: 'Cardio por intervalos', tipo: tipos[1], dia: dias[4], localId: 'surco', hora: '18:30' },
      { id: 'clase-6', nombre: 'Circuito de fin de semana', tipo: tipos[2], dia: dias[5], localId: 'surco', hora: '09:00' }
    ],
    usuarios: []
  };

  function clave(coleccion) {
    return 'powergym_' + coleccion;
  }

  function leer(coleccion) {
    let registros;
    try {
      registros = JSON.parse(localStorage.getItem(clave(coleccion)));
    } catch {
      registros = null;
    }

    // Los planes de la versión anterior solo tenían nombre y precio.
    return (Array.isArray(registros) ? registros : iniciales[coleccion]).map((registro, indice) => ({
      ...(coleccion === 'planes' ? { activo: true } : {}),
      ...registro,
      id: registro.id ?? coleccion + '-' + indice
    }));
  }

  function guardar(coleccion, registros) {
    localStorage.setItem(clave(coleccion), JSON.stringify(registros));
  }

  function nuevoId() {
    return globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  }

  window.PowerGymDatos = { dias, tipos, clave, leer, guardar, nuevoId };
})();
