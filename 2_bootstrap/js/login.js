(function () {
  const datos = window.PowerGymDatos;
  const auth = window.PowerGymAuth;
  const error = document.getElementById('login-error');

  function entrar(nombre, correo, rol) {
    const email = correo.trim().toLowerCase();
    const usuarios = datos.leer('usuarios');
    let usuario = usuarios.find(registro => registro.email.toLowerCase() === email);

    if (usuario && usuario.rol !== rol) {
      error.textContent = 'Este correo está asociado a otro tipo de cuenta.';
      error.classList.remove('d-none');
      return;
    }

    if (!usuario) {
      usuario = { id: datos.nuevoId(), nombre: nombre.trim(), email, rol };
      if (rol === 'usuario') {
        const planes = datos.leer('planes').filter(plan => plan.activo);
        usuario.planId = (planes.find(plan => plan.id === 'pro') ?? planes[0])?.id ?? '';
      }
      datos.guardar('usuarios', [...usuarios, usuario]);
    }

    auth.setUser(usuario);
    window.location.href = rol === 'admin' ? 'admin.html' : 'perfil.html';
  }

  document.getElementById('form-login').addEventListener('submit', event => {
    event.preventDefault();
    entrar(
      document.getElementById('login-nombre').value,
      document.getElementById('login-email').value,
      document.getElementById('login-rol').value
    );
  });
  document.getElementById('demo-user').addEventListener('click', () => entrar('Eduardo Ayala', 'socio@powergym.pe', 'usuario'));
  document.getElementById('demo-admin').addEventListener('click', () => entrar('Admin PowerGym', 'admin@powergym.pe', 'admin'));
})();
