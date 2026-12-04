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
      'html[data-theme="light"] body, html[data-theme="light"] section, html[data-theme="light"] header, html[data-theme="light"] footer, html[data-theme="light"] .navbar, html[data-theme="light"] .hero, html[data-theme="light"] .pie, html[data-theme="light"] .horarios, html[data-theme="light"] .suscripcion { background: #f4f4f4 !important; color: #111111 !important; }' +
      'html[data-theme="light"] .hero::before { background: rgba(255,255,255,0.75) !important; }' +
      'html[data-theme="light"] .tarjeta, html[data-theme="light"] .imc-card, html[data-theme="light"] .auth-box, html[data-theme="light"] .perfil-box, html[data-theme="light"] .admin-box, html[data-theme="light"] .drawer, html[data-theme="light"] .dash-stat, html[data-theme="light"] .perfil-stat, html[data-theme="light"] .imc-resultado { background: #ffffff !important; color: #111111 !important; border-color: #dddddd !important; }' +
      'html[data-theme="light"] h1, html[data-theme="light"] h2, html[data-theme="light"] h3, html[data-theme="light"] h4, html[data-theme="light"] p, html[data-theme="light"] li, html[data-theme="light"] td, html[data-theme="light"] th, html[data-theme="light"] .logo, html[data-theme="light"] .menu a { color: #111111 !important; }' +
      'html[data-theme="light"] .btn, html[data-theme="light"] .btn-drawer { color: #ffffff !important; }' +
      'html[data-theme="light"] .btn-drawer { background: #e53935 !important; }' +
      'html[data-theme="light"] input, html[data-theme="light"] select { background: #ffffff !important; color: #111111 !important; border-color: #cccccc !important; }';
    document.head.appendChild(s);
  }

  function applyTheme(theme) {
    ensureLightStyles();
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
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
