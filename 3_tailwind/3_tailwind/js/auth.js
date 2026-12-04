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
      'html[data-theme="light"] body, html[data-theme="light"] .bg-black, html[data-theme="light"] header, html[data-theme="light"] section, html[data-theme="light"] footer { background-color: #f4f4f4 !important; color: #111111 !important; }' +
      'html[data-theme="light"] .bg-neutral-900, html[data-theme="light"] .bg-neutral-800, html[data-theme="light"] .bg-white, html[data-theme="light"] aside, html[data-theme="light"] .auth-box, html[data-theme="light"] .perfil-box, html[data-theme="light"] .admin-box { background-color: #ffffff !important; color: #111111 !important; border-color: #dddddd !important; }' +
      'html[data-theme="light"] .text-white, html[data-theme="light"] .text-gray-300, html[data-theme="light"] .text-neutral-300, html[data-theme="light"] .text-neutral-400, html[data-theme="light"] nav a { color: #111111 !important; }' +
      'html[data-theme="light"] .bg-red-600, html[data-theme="light"] .bg-red-700, html[data-theme="light"] #btn-abrir-drawer { color: #ffffff !important; }' +
      'html[data-theme="light"] #btn-abrir-drawer { background-color: #e53935 !important; }' +
      'html[data-theme="light"] input, html[data-theme="light"] select { background-color: #ffffff !important; color: #111111 !important; border-color: #cccccc !important; }';
    document.head.appendChild(s);
  }

  function applyTheme(theme) {
    ensureLightStyles();
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'light') {
      document.body.classList.remove('bg-black', 'text-white');
      document.body.classList.add('bg-gray-100', 'text-gray-900');
    } else {
      document.body.classList.remove('bg-gray-100', 'text-gray-900');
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
    if (linkLogin) linkLogin.classList.toggle('hidden', !!user);
    if (linkPerfil) linkPerfil.classList.toggle('hidden', !user);
    if (linkAdmin) linkAdmin.classList.toggle('hidden', !(user && user.rol === 'admin'));
    if (btnLogout) {
      btnLogout.classList.toggle('hidden', !user);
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