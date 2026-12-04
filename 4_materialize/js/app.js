(function () {
  var FLASH_KEY = 'powergym_mensaje';
  var THEME_KEY = 'powergym_theme';
  var routes = [
    ['Inicio', 'materialize.html'],
    ['Servicios', 'materialize.html#servicios'],
    ['Planes', 'planes.html'],
    ['Locales', 'locales.html'],
    ['Horarios', 'horarios.html'],
    ['Entrenadores', 'entrenadores.html'],
    ['Nutrición', 'nutricion.html'],
    ['Mi progreso', 'progreso.html'],
    ['Calculadora de IMC', 'imc.html'],
    ['Mi perfil', 'perfil.html'],
    ['Panel de administración', 'admin.html'],
    ['Testimonios', 'materialize.html#testimonios'],
    ['Preguntas frecuentes', 'materialize.html#faq'],
    ['Contacto', 'materialize.html#contacto']
  ];

  function notify(message, color) {
    if (!window.M) return;
    var content = document.createElement('span');
    content.setAttribute('role', 'status');
    content.textContent = message;
    M.toast({ html: content, classes: color || 'grey darken-4', displayLength: 2500 });
  }

  function redirect(page, message) {
    try {
      sessionStorage.setItem(FLASH_KEY, message);
    } catch (error) {
      // La navegación sigue disponible aunque el navegador bloquee sessionStorage.
    }
    window.location.assign(page);
  }

  function showFlash() {
    try {
      var message = sessionStorage.getItem(FLASH_KEY);
      sessionStorage.removeItem(FLASH_KEY);
      if (message) notify(message);
    } catch (error) {
      // El aviso entre páginas es opcional si el almacenamiento está bloqueado.
    }
  }

  function initDrawer(trigger) {
    var drawer = document.createElement('ul');
    drawer.id = trigger.dataset.target;
    drawer.className = 'sidenav grey darken-4 white-text no-autoinit';
    drawer.inert = true;
    drawer.setAttribute('aria-label', 'Menú de POWER GYM');
    drawer.innerHTML =
      '<li><span class="subheader white-text" id="drawer-user-info"></span></li>' +
      '<li><button type="button" id="btn-cerrar-menu" class="btn-flat white-text waves-effect waves-light">Cerrar menú</button></li>' +
      routes.map(function (route) {
        return '<li><a class="white-text waves-effect" href="' + route[1] + '">' + route[0] + '</a></li>';
      }).join('') +
      '<li><div class="divider"></div></li>' +
      '<li><a id="link-login" class="white-text waves-effect" href="login.html">Iniciar sesión</a></li>' +
      '<li><button type="button" id="btn-tema" class="btn-flat white-text waves-effect waves-light">Activar modo claro</button></li>' +
      '<li id="drawer-logout"><button type="button" id="btn-logout" class="btn-flat white-text waves-effect waves-light">Cerrar sesión</button></li>';
    document.body.appendChild(drawer);

    var closeButton = document.getElementById('btn-cerrar-menu');
    var sidenav = M.Sidenav.init(drawer, {
      onOpenStart: function () {
        trigger.setAttribute('aria-expanded', 'true');
        drawer.inert = false;
        notify('Menú abierto.');
      },
      onOpenEnd: function () { closeButton.focus(); },
      onCloseStart: function () {
        trigger.setAttribute('aria-expanded', 'false');
        drawer.inert = true;
        trigger.focus();
      }
    });
    function closeMenu() {
      sidenav.close();
      notify('Menú cerrado.');
    }
    closeButton.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && sidenav.isOpen) closeMenu();
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      var url = new URL(link.href);
      if (url.pathname === window.location.pathname && !url.hash) {
        link.setAttribute('aria-current', 'page');
      }
      link.addEventListener('click', function (event) {
        var message = 'Abriendo ' + link.textContent.trim() + '.';
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
          notify(message);
          return;
        }
        event.preventDefault();
        sidenav.close();
        if (url.pathname === window.location.pathname) {
          if (url.hash) window.location.hash = url.hash;
          notify(message);
        } else {
          notify(message);
          // El aviso se alcanza a ver incluso si la página de destino usa otro script.
          window.setTimeout(function () { window.location.assign(link.href); }, 650);
        }
      });
    });

    var userInfo = document.getElementById('drawer-user-info');
    var loginLink = document.getElementById('link-login');
    var logoutItem = document.getElementById('drawer-logout');
    function updateDrawerUser() {
      var user = window.PowerGymAuth.getUser();
      userInfo.textContent = user ? user.nombre + ' · ' + (user.rol === 'admin' ? 'Admin' : 'Socio') : 'POWER GYM';
      loginLink.parentElement.hidden = Boolean(user);
      logoutItem.hidden = !user;
    }
    document.getElementById('btn-logout').addEventListener('click', function () {
      window.PowerGymAuth.setUser(null);
      if (document.body.dataset.requiere) {
        redirect('materialize.html', 'Sesión cerrada.');
      } else {
        updateDrawerUser();
        sidenav.close();
        notify('Sesión cerrada.');
      }
    });
    updateDrawerUser();
  }

  function initTheme() {
    var themeButton = document.getElementById('btn-tema');
    // Alterna colores con las utilidades de Materialize.
    var colors = [
      ['.black', ['black'], ['grey', 'lighten-4']],
      ['.grey.darken-4', ['grey', 'darken-4'], ['white']],
      ['.grey.darken-3', ['grey', 'darken-3'], ['grey', 'lighten-3']],
      ['.white-text:not(.btn):not(.btn-large):not(.red)', ['white-text'], ['black-text']],
      ['.grey-text', ['text-lighten-1', 'text-lighten-2'], ['text-darken-2']],
      ['.red-text.text-accent-2, .red-text.text-accent-3', ['text-accent-2', 'text-accent-3'], ['text-darken-4']]
    ].flatMap(function (pair) {
      return Array.from(document.querySelectorAll(pair[0]), function (element) {
        return {
          element: element,
          dark: pair[1].filter(function (name) { return element.classList.contains(name); }),
          light: pair[2]
        };
      });
    });

    function applyTheme(light) {
      colors.forEach(function (color) {
        color.element.classList.remove.apply(color.element.classList, light ? color.dark : color.light);
        color.element.classList.add.apply(color.element.classList, light ? color.light : color.dark);
      });
      themeButton.textContent = light ? 'Activar modo oscuro' : 'Activar modo claro';
    }

    var light = localStorage.getItem(THEME_KEY) === 'light';
    applyTheme(light);
    themeButton.addEventListener('click', function () {
      light = !light;
      localStorage.setItem(THEME_KEY, light ? 'light' : 'dark');
      applyTheme(light);
      notify(light ? 'Modo claro activado.' : 'Modo oscuro activado.');
    });
  }

  function initFaq() {
    var faq = document.querySelector('#faq .collapsible');
    if (!faq) return;
    function setExpanded(item, isExpanded) {
      item.querySelector('.collapsible-header').setAttribute('aria-expanded', isExpanded);
    }
    M.Collapsible.init(faq, {
      onOpenStart: function (item) { setExpanded(item, true); },
      onCloseStart: function (item) { setExpanded(item, false); }
    });
    faq.addEventListener('keydown', function (event) {
      if (event.key === ' ' && event.target.classList.contains('collapsible-header')) {
        event.preventDefault();
        event.target.click();
      }
    });
    Array.from(faq.children).forEach(function (item) {
      setExpanded(item, item.classList.contains('active'));
    });
  }

  function initHome() {
    document.querySelectorAll('.modal-trigger[data-servicio]').forEach(function (button) {
      button.addEventListener('click', function () {
        document.getElementById('modal-titulo').textContent = 'Reservar: ' + button.dataset.servicio;
      });
    });

    var form = document.getElementById('form-suscripcion');
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var correo = document.getElementById('correo');
      if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo.value.trim())) {
        notify('¡Gracias! Te escribiremos pronto.', 'green darken-2');
        form.reset();
        if (window.M) M.updateTextFields();
      } else {
        correo.classList.add('invalid');
        notify('Ingresa un correo electrónico válido.', 'red darken-3');
        correo.focus();
      }
    });
  }

  window.PowerGymUI = { notify: notify, redirect: redirect };

  document.addEventListener('DOMContentLoaded', function () {
    var access = document.body.dataset.requiere;
    if (access) {
      var user = window.PowerGymAuth.getUser();
      if (!user || (access === 'admin' && user.rol !== 'admin')) {
        redirect('login.html', access === 'admin'
          ? 'Inicia sesión como administrador para abrir el panel.'
          : 'Inicia sesión para ver tu perfil.');
        return;
      }
      document.querySelector('main').hidden = false;
    }

    initHome();
    if (!window.M) return;
    M.AutoInit();
    initFaq();
    var trigger = document.querySelector('.sidenav-trigger[data-target="menu-gimnasio"]');
    if (trigger) {
      initDrawer(trigger);
      initTheme();
    }
    showFlash();
  });
})();
