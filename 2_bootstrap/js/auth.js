(function () {
  const USER_KEY = 'powergym_user';
  const THEME_KEY = 'powergym_theme';

  function getUser() {
    try {
      const sesion = JSON.parse(localStorage.getItem(USER_KEY));
      if (!sesion?.id || !window.PowerGymDatos) return sesion;
      return window.PowerGymDatos.leer('usuarios').find(usuario => usuario.id === sesion.id) ?? null;
    } catch {
      return null;
    }
  }

  function setUser(user) {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }

  function initTheme() {
    const boton = document.getElementById('btn-tema');

    function applyTheme(theme) {
      document.documentElement.dataset.bsTheme = theme;
      if (boton) boton.textContent = theme === 'light' ? 'Modo oscuro' : 'Modo claro';
    }

    applyTheme(localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark');
    boton?.addEventListener('click', () => {
      const siguiente = document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_KEY, siguiente);
      applyTheme(siguiente);
    });
  }

  function initDrawerAuth() {
    const user = getUser();
    const info = document.getElementById('drawer-user-info');
    const logout = document.getElementById('btn-logout');

    if (info) info.textContent = user ? user.nombre + ' (' + user.rol.toUpperCase() + ')' : 'Visitante (Sin registrar)';
    document.getElementById('link-login')?.classList.toggle('d-none', !!user);
    document.getElementById('link-perfil')?.classList.toggle('d-none', !user);
    document.getElementById('link-admin')?.classList.toggle('d-none', user?.rol !== 'admin');
    logout?.classList.toggle('d-none', !user);
    logout?.addEventListener('click', () => {
      setUser(null);
      window.location.reload();
    });
  }

  window.PowerGymAuth = { getUser, setUser };
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initDrawerAuth();
  });
})();
