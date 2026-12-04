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
      'html[data-bs-theme="light"] body, html[data-bs-theme="light"] .bg-black, html[data-bs-theme="light"] nav, html[data-bs-theme="light"] header, html[data-bs-theme="light"] footer, html[data-bs-theme="light"] section { background-color: #f4f4f4 !important; color: #111111 !important; }' +
      'html[data-bs-theme="light"] .card, html[data-bs-theme="light"] .bg-dark, html[data-bs-theme="light"] .offcanvas, html[data-bs-theme="light"] .auth-box, html[data-bs-theme="light"] .perfil-box, html[data-bs-theme="light"] .admin-box { background-color: #ffffff !important; color: #111111 !important; border-color: #dddddd !important; }' +
      'html[data-bs-theme="light"] .text-white, html[data-bs-theme="light"] .nav-link, html[data-bs-theme="light"] .navbar-brand { color: #111111 !important; }' +
      'html[data-bs-theme="light"] .navbar-toggler { background-color: #e53935 !important; }' +
      'html[data-bs-theme="light"] input, html[data-bs-theme="light"] select { background-color: #ffffff !important; color: #111111 !important; border-color: #cccccc !important; }';
    document.head.appendChild(s);
  }

  function applyTheme(theme) {
    ensureLightStyles();
    document.documentElement.setAttribute('data-bs-theme', theme);
    if (theme === 'light') {
      document.body.classList.remove('bg-black', 'text-white');
      document.body.classList.add('bg-light', 'text-dark');
    } else {
      document.body.classList.remove('bg-light', 'text-dark');
      document.body.classList.add('bg-black', 'text-white');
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
    if (linkLogin) linkLogin.classList.toggle('d-none', !!user);
    if (linkPerfil) linkPerfil.classList.toggle('d-none', !user);
    if (linkAdmin) linkAdmin.classList.toggle('d-none', !(user && user.rol === 'admin'));
    if (btnLogout) {
      btnLogout.classList.toggle('d-none', !user);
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
