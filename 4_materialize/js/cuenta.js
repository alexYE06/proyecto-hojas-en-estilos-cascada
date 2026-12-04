(function () {
  var PLANES_KEY = 'powergym_planes';
  var planesIniciales = [
    { nombre: 'Plan Básico', precio: 'S/ 89 / mes' },
    { nombre: 'Plan Pro', precio: 'S/ 129 / mes' }
  ];
  var auth = window.PowerGymAuth;
  var ui = window.PowerGymUI;

  function iniciarSesion(usuario) {
    auth.setUser(usuario);
    ui.redirect(usuario.rol === 'admin' ? 'admin.html' : 'perfil.html', 'Sesión iniciada.');
  }

  function initLogin(form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var nombre = form.elements.nombre.value.trim();
      if (!nombre) {
        ui.notify('Ingresa tu nombre.', 'red darken-3');
        form.elements.nombre.focus();
        return;
      }
      iniciarSesion({
        nombre: nombre,
        email: form.elements.email.value.trim(),
        rol: form.elements.rol.value
      });
    });
    document.getElementById('demo-user').addEventListener('click', function () {
      iniciarSesion({ nombre: 'Eduardo Ayala', email: 'socio@powergym.pe', rol: 'usuario' });
    });
    document.getElementById('demo-admin').addEventListener('click', function () {
      iniciarSesion({ nombre: 'Admin PowerGym', email: 'admin@powergym.pe', rol: 'admin' });
    });
  }

  function initPerfil(nombre) {
    var usuario = auth.getUser();
    nombre.textContent = usuario.nombre;
    document.getElementById('p-email').textContent = usuario.email;
    document.getElementById('btn-salir').addEventListener('click', function () {
      auth.setUser(null);
      ui.redirect('materialize.html', 'Sesión cerrada.');
    });
  }

  function getPlanes() {
    try {
      var guardados = JSON.parse(localStorage.getItem(PLANES_KEY));
      return Array.isArray(guardados) ? guardados : planesIniciales.slice();
    } catch (error) {
      return planesIniciales.slice();
    }
  }

  function initAdmin(form) {
    var lista = document.getElementById('lista-planes');
    function guardarPlanes(planes, mensaje) {
      try {
        localStorage.setItem(PLANES_KEY, JSON.stringify(planes));
      } catch (error) {
        ui.notify('No se pudieron guardar los cambios.', 'red darken-3');
        return false;
      }
      renderPlanes();
      ui.notify(mensaje, 'green darken-2');
      return true;
    }

    function renderPlanes() {
      lista.replaceChildren();
      var planes = getPlanes();
      if (!planes.length) {
        var vacio = document.createElement('li');
        vacio.className = 'collection-item grey lighten-4 black-text';
        vacio.textContent = 'No hay planes registrados.';
        lista.appendChild(vacio);
        return;
      }
      planes.forEach(function (plan) {
        var item = document.createElement('li');
        item.className = 'collection-item grey lighten-4 black-text';
        var nombre = document.createElement('strong');
        nombre.textContent = plan.nombre;
        var accion = document.createElement('div');
        accion.className = 'section';
        var eliminar = document.createElement('button');
        eliminar.type = 'button';
        eliminar.className = 'btn-small red darken-4 waves-effect waves-light';
        eliminar.textContent = 'Eliminar';
        eliminar.setAttribute('aria-label', 'Eliminar ' + plan.nombre);
        eliminar.addEventListener('click', function () {
          var actuales = getPlanes();
          var indice = actuales.findIndex(function (actual) {
            return actual.nombre === plan.nombre && actual.precio === plan.precio;
          });
          if (indice < 0) {
            renderPlanes();
            return;
          }
          actuales.splice(indice, 1);
          if (guardarPlanes(actuales, 'Plan eliminado.')) form.elements.nombre.focus();
        });
        accion.appendChild(eliminar);
        item.append(nombre, document.createElement('br'), plan.precio, accion);
        lista.appendChild(item);
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var nombre = form.elements.nombre.value.trim();
      var precio = form.elements.precio.value.trim();
      if (!nombre || !precio) {
        ui.notify('Completa el nombre y el precio del plan.', 'red darken-3');
        form.elements[nombre ? 'precio' : 'nombre'].focus();
        return;
      }
      var planes = getPlanes();
      planes.push({ nombre: nombre, precio: precio });
      if (guardarPlanes(planes, 'Plan agregado.')) {
        form.reset();
        form.elements.nombre.focus();
      }
    });
    window.addEventListener('storage', function (event) {
      if (event.key === PLANES_KEY) renderPlanes();
    });
    renderPlanes();
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelector('main').hidden) return;
    var login = document.getElementById('form-login');
    var perfil = document.getElementById('p-nombre');
    var admin = document.getElementById('form-plan');
    if (login) initLogin(login);
    if (perfil) initPerfil(perfil);
    if (admin) initAdmin(admin);
  });
})();
