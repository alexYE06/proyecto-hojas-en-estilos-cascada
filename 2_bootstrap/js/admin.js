(function () {
  const datos = window.PowerGymDatos;
  const auth = window.PowerGymAuth;
  const sesion = auth.getUser();

  if (sesion?.rol !== 'admin') {
    window.location.replace(sesion ? 'perfil.html' : 'login.html');
    return;
  }

  const $ = id => document.getElementById(id);
  const nombres = { planes: 'Planes', locales: 'Sedes', horarios: 'Horarios', usuarios: 'Usuarios y socios' };
  const entidades = { planes: 'plan', locales: 'sede', horarios: 'clase', usuarios: 'usuario' };
  const roles = [{ id: 'usuario', nombre: 'Socio' }, { id: 'admin', nombre: 'Administrador' }];
  const opciones = valores => valores.map(valor => ({ id: valor, nombre: valor }));
  const campos = {
    planes: [
      { clave: 'nombre', etiqueta: 'Nombre' },
      { clave: 'precio', etiqueta: 'Precio', ayuda: 'Ej. S/ 129 / mes' },
      { clave: 'descripcion', etiqueta: 'Descripción', opcional: true },
      { clave: 'activo', etiqueta: 'Activo', tipo: 'checkbox', inicial: true },
      { clave: 'popular', etiqueta: 'Más popular', tipo: 'checkbox' }
    ],
    locales: [
      { clave: 'nombre', etiqueta: 'Sede' },
      { clave: 'direccion', etiqueta: 'Dirección' },
      { clave: 'horario', etiqueta: 'Horario de atención' },
      { clave: 'servicios', etiqueta: 'Servicios' },
      { clave: 'mapa', etiqueta: 'URL del mapa', tipo: 'url', opcional: true, soloEditor: true }
    ],
    horarios: [
      { clave: 'nombre', etiqueta: 'Clase' },
      { clave: 'tipo', etiqueta: 'Tipo', opciones: () => opciones(datos.tipos) },
      { clave: 'dia', etiqueta: 'Día', opciones: () => opciones(datos.dias) },
      { clave: 'hora', etiqueta: 'Hora', tipo: 'time' },
      { clave: 'localId', etiqueta: 'Sede', opciones: () => datos.leer('locales') }
    ],
    usuarios: [
      { clave: 'nombre', etiqueta: 'Nombre' },
      { clave: 'email', etiqueta: 'Correo', tipo: 'email' },
      { clave: 'rol', etiqueta: 'Rol', opciones: () => roles, inicial: 'usuario' },
      { clave: 'planId', etiqueta: 'Plan', opciones: () => datos.leer('planes'), opcional: true }
    ]
  };

  const form = $('form-editor');
  const tabla = $('tabla-admin');
  const secciones = document.querySelectorAll('[data-coleccion]');
  const editor = new bootstrap.Modal($('editor'));
  const confirmacion = new bootstrap.Modal($('confirmacion'));
  let coleccion = 'planes';
  let operacion;

  function mensaje(texto, variante) {
    const aviso = $('mensaje-admin');
    aviso.textContent = texto;
    aviso.className = 'alert alert-' + variante;
  }

  function boton(texto, clase, accion) {
    const elemento = document.createElement('button');
    elemento.type = 'button';
    elemento.className = 'btn btn-sm ' + clase;
    elemento.textContent = texto;
    elemento.addEventListener('click', () => accion(elemento));
    return elemento;
  }

  function insignia(celda, texto, variante) {
    const etiqueta = document.createElement('span');
    etiqueta.className = 'badge text-bg-' + variante;
    etiqueta.textContent = texto;
    celda.append(etiqueta);
  }

  function renderizar() {
    $('metrica-socios').textContent = datos.leer('usuarios').filter(usuario => usuario.rol === 'usuario').length;
    $('metrica-planes').textContent = datos.leer('planes').filter(plan => plan.activo).length;
    $('metrica-locales').textContent = datos.leer('locales').length;
    $('metrica-horarios').textContent = datos.leer('horarios').length;
    $('titulo-coleccion').textContent = nombres[coleccion];
    $('nuevo-registro').textContent = 'Agregar ' + entidades[coleccion];

    secciones.forEach(boton => {
      const activa = boton.dataset.coleccion === coleccion;
      boton.classList.toggle('active', activa);
      boton.classList.toggle('text-body', !activa);
      boton.setAttribute('aria-pressed', String(activa));
    });

    const visibles = campos[coleccion].filter(campo => !campo.soloEditor);
    const encabezado = $('encabezado-admin');
    encabezado.replaceChildren();
    const filaTitulos = encabezado.insertRow();
    [...visibles.map(campo => campo.etiqueta), 'Acciones'].forEach(titulo => {
      const th = document.createElement('th');
      th.scope = 'col';
      th.textContent = titulo;
      filaTitulos.append(th);
    });

    tabla.replaceChildren();
    const registros = datos.leer(coleccion);
    registros.forEach(registro => {
      const fila = tabla.insertRow();
      visibles.forEach(campo => {
        const celda = fila.insertCell();
        const valor = registro[campo.clave];
        if (campo.tipo === 'checkbox') {
          insignia(celda, valor ? 'Sí' : 'No', valor ? 'success' : 'secondary');
        } else if (campo.opciones) {
          celda.textContent = campo.opciones().find(opcion => opcion.id === valor)?.nombre ?? '—';
        } else {
          celda.className = 'text-break';
          celda.textContent = valor || '—';
        }
      });

      const acciones = document.createElement('div');
      acciones.className = 'd-flex flex-wrap gap-2';
      acciones.append(
        boton('Editar', 'btn-outline-secondary', disparador => abrirEditor(registro, disparador)),
        boton('Eliminar', 'btn-outline-danger', disparador => pedirEliminar(registro, disparador))
      );
      fila.insertCell().append(acciones);
    });

    if (!registros.length) {
      const celda = tabla.insertRow().insertCell();
      celda.colSpan = visibles.length + 1;
      celda.className = 'text-center text-body-secondary py-4';
      celda.textContent = 'Aún no hay registros en esta sección.';
    }
  }

  function crearCampo(campo, registro) {
    const grupo = document.createElement('div');
    const label = document.createElement('label');
    const control = document.createElement(campo.opciones ? 'select' : 'input');
    control.id = 'campo-' + campo.clave;
    control.name = campo.clave;
    label.htmlFor = control.id;
    label.textContent = campo.etiqueta;
    const valor = registro?.[campo.clave] ?? campo.inicial ?? '';

    if (campo.tipo === 'checkbox') {
      grupo.className = 'form-check';
      label.className = 'form-check-label';
      control.className = 'form-check-input';
      control.type = 'checkbox';
      control.checked = Boolean(valor);
      grupo.append(control, label);
      return grupo;
    }

    label.className = 'form-label';
    control.required = !campo.opcional;
    if (campo.opciones) {
      control.className = 'form-select';
      control.add(new Option(campo.opcional ? 'Sin asignar' : 'Selecciona una opción', ''));
      campo.opciones().forEach(opcion => control.add(new Option(opcion.nombre, opcion.id)));
    } else {
      control.className = 'form-control';
      control.type = campo.tipo ?? 'text';
      control.maxLength = campo.tipo === 'url' ? 500 : 180;
      if (campo.ayuda) control.placeholder = campo.ayuda;
      if (control.required && control.type === 'text') control.pattern = '.*\\S.*';
    }

    control.value = valor;
    grupo.append(label, control);
    return grupo;
  }

  function abrirEditor(registro, disparador) {
    if (coleccion === 'horarios' && !datos.leer('locales').length) {
      mensaje('Agrega una sede antes de programar una clase.', 'warning');
      return;
    }

    operacion = { coleccion, id: registro?.id };
    $('editor-titulo').textContent = (registro ? 'Editar ' : 'Agregar ') + entidades[coleccion];
    $('error-editor').classList.add('d-none');
    form.replaceChildren(...campos[coleccion].map(campo => crearCampo(campo, registro)));
    editor.show(disparador);
  }

  function esCuentaActual(registro) {
    return registro && (sesion.id ? registro.id === sesion.id : registro.email === sesion.email);
  }

  function validar(tipo, nuevo, anterior, registros) {
    if (tipo === 'usuarios') {
      nuevo.email = nuevo.email.toLowerCase();
      if (registros.some(usuario => usuario.id !== nuevo.id && usuario.email.toLowerCase() === nuevo.email)) {
        return 'Ya existe un usuario con ese correo.';
      }
      if (esCuentaActual(anterior) && nuevo.rol !== 'admin') {
        return 'La cuenta con la sesión abierta debe conservar el rol de administrador.';
      }
      if (nuevo.rol === 'admin') nuevo.planId = '';
    }

    if (tipo === 'horarios' && !datos.leer('locales').some(local => local.id === nuevo.localId)) {
      return 'Selecciona una sede disponible.';
    }

    return '';
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const { coleccion: tipo, id } = operacion;
    const registros = datos.leer(tipo);
    const anterior = registros.find(registro => registro.id === id);
    const nuevo = { ...anterior, id: id ?? datos.nuevoId() };

    campos[tipo].forEach(campo => {
      const control = form.elements.namedItem(campo.clave);
      nuevo[campo.clave] = campo.tipo === 'checkbox' ? control.checked : control.value.trim();
    });

    const problema = id && !anterior ? 'El registro ya no está disponible.' : validar(tipo, nuevo, anterior, registros);
    if (problema) {
      $('error-editor').textContent = problema;
      $('error-editor').classList.remove('d-none');
      return;
    }

    datos.guardar(tipo, id ? registros.map(registro => registro.id === id ? nuevo : registro) : [...registros, nuevo]);
    if (tipo === 'usuarios' && esCuentaActual(anterior)) auth.setUser(nuevo);
    editor.hide();
    renderizar();
    mensaje(id ? 'Cambios guardados.' : 'Registro agregado.', 'success');
  });

  function pedirEliminar(registro, disparador) {
    operacion = { coleccion, id: registro.id };
    $('texto-confirmacion').textContent = '¿Quieres eliminar «' + registro.nombre + '»?';
    confirmacion.show(disparador);
  }

  $('eliminar-registro').addEventListener('click', () => {
    const { coleccion: tipo, id } = operacion;
    const registros = datos.leer(tipo);
    let problema = '';

    if (tipo === 'locales' && datos.leer('horarios').some(clase => clase.localId === id)) {
      problema = 'Reasigna o elimina las clases de esta sede antes de eliminarla.';
    } else if (tipo === 'planes' && datos.leer('usuarios').some(usuario => usuario.planId === id)) {
      problema = 'Reasigna el plan de los socios antes de eliminarlo.';
    } else if (tipo === 'usuarios' && esCuentaActual(registros.find(registro => registro.id === id))) {
      problema = 'Cierra sesión y usa otra cuenta administradora para eliminar esta cuenta.';
    }

    confirmacion.hide();
    if (problema) {
      mensaje(problema, 'warning');
      return;
    }

    datos.guardar(tipo, registros.filter(registro => registro.id !== id));
    renderizar();
    mensaje('Registro eliminado.', 'success');
  });

  $('nuevo-registro').addEventListener('click', event => abrirEditor(null, event.currentTarget));
  $('editor').addEventListener('shown.bs.modal', () => form.elements[0]?.focus());
  // Al actualizar la tabla, el botón que abrió el modal puede haber desaparecido.
  [$('editor'), $('confirmacion')].forEach(modal => {
    modal.addEventListener('hidden.bs.modal', () => $('nuevo-registro').focus());
  });

  secciones.forEach(boton => boton.addEventListener('click', () => {
    coleccion = boton.dataset.coleccion;
    $('mensaje-admin').classList.add('d-none');
    renderizar();
  }));

  window.addEventListener('storage', event => {
    if (event.key === null || event.key.startsWith('powergym_')) {
      if (auth.getUser()?.rol !== 'admin') window.location.replace('login.html');
      else renderizar();
    }
  });

  renderizar();
  $('panel-admin').hidden = false;
})();
