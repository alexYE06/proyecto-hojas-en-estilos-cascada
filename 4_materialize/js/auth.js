(function () {
  var USER_KEY = 'powergym_user';
  var THEME_KEY = 'powergym_theme';

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY));
    } catch (e) {
      return null;
    }
  }

  function setUser(user) {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }

  function ensureLightStyles() {
    if (document.getElementById('pg-light-css')) return;
    var s = document.createElement('style');
    s.id = 'pg-light-css';
    s.textContent =
      'body { transition: background-color 0.35s ease, color 0.35s ease; }' +
      'html[data-theme="light"] body, html[data-theme="light"] .black, html[data-theme="light"] nav, html[data-theme="light"] header, html[data-theme="light"] section, html[data-theme="light"] footer { background-color: #f4f4f4 !important; color: #111111 !important; }' +
      'html[data-theme="light"] .card, html[data-theme="light"] .grey.darken-4, html[data-theme="light"] .grey.darken-3, html[data-theme="light"] .sidenav, html[data-theme="light"] .auth-box, html[data-theme="light"] .perfil-box, html[data-theme="light"] .admin-box { background-color: #ffffff !important; color: #111111 !important; }' +
      'html[data-theme="light"] .white-text, html[data-theme="light"] .grey-text, html[data-theme="light"] nav a { color: #111111 !important; }' +
      'html[data-theme="light"] .btn, html[data-theme="light"] .btn-floating { color: #ffffff !important; }' +
      'html[data-theme="light"] input, html[data-theme="light"] select { background-color: #ffffff !important; color: #111111 !important; }';
    document.head.appendChild(s);
  }

  function applyTheme(theme) {
    ensureLightStyles();
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'light') {
      document.body.classList.remove('black', 'white-text');
      document.body.classList.add('grey', 'lighten-4', 'black-text');
    } else {
      document.body.classList.remove('grey', 'lighten-4', 'black-text');
      document.body.classList.add('black', 'white-text');
    }
    var btnTema = document.getElementById('btn-tema');
    if (btnTema) {
      btnTema.textContent = theme === 'light' ? '🌙 Modo Oscuro' : '☀️ Modo Claro';
    }
  }

  function initTheme() {
    var saved = localStorage.getItem(THEME_KEY) || 'dark';
    applyTheme(saved);
    var btnTema = document.getElementById('btn-tema');
    if (btnTema) {
      btnTema.addEventListener('click', function () {
        var current = localStorage.getItem(THEME_KEY) || 'dark';
        var next = current === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }
  }

  function initDrawerAuth() {
    var user = getUser();
    var infoEl = document.getElementById('drawer-user-info');
    var linkLogin = document.getElementById('link-login');
    var linkPerfil = document.getElementById('link-perfil');
    var linkAdmin = document.getElementById('link-admin');
    var btnLogout = document.getElementById('btn-logout');

    if (infoEl) {
      infoEl.textContent = user ? user.nombre + ' (' + user.rol.toUpperCase() + ')' : 'Visitante (Sin registrar)';
    }
    if (linkLogin) linkLogin.style.display = user ? 'none' : 'block';
    if (linkPerfil) linkPerfil.style.display = user ? 'block' : 'none';
    if (linkAdmin) linkAdmin.style.display = (user && user.rol === 'admin') ? 'block' : 'none';
    if (btnLogout) {
      btnLogout.style.display = user ? 'block' : 'none';
      btnLogout.addEventListener('click', function () {
        setUser(null);
        window.location.reload();
      });
    }
  }

  window.PowerGymAuth = {
    getUser: getUser,
    setUser: setUser
  };

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initDrawerAuth();
  });
})();
