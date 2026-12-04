(function () {
  const auth = window.PowerGymAuth;
  const usuario = auth.getUser();

  if (!usuario) {
    window.location.replace('login.html');
    return;
  }

  const admin = usuario.rol === 'admin';
  const plan = window.PowerGymDatos.leer('planes').find(registro =>
    registro.id === (usuario.planId ?? (usuario.id ? '' : 'pro'))
  );
  const estado = document.getElementById('p-estado');
  document.getElementById('p-nombre').textContent = usuario.nombre;
  document.getElementById('p-email').textContent = usuario.email;
  document.getElementById('p-plan').textContent = admin ? 'Cuenta administradora' : (plan?.nombre ?? 'Sin plan asignado');
  if (!admin && plan) {
    estado.textContent = plan.activo ? 'Activa' : 'Inactiva';
    estado.classList.add(plan.activo ? 'text-bg-success' : 'text-bg-secondary');
  }

  document.getElementById('p-admin').classList.toggle('d-none', !admin);
  document.getElementById('perfil').hidden = false;
  document.getElementById('btn-salir').addEventListener('click', () => {
    auth.setUser(null);
    window.location.href = 'bootstrap.html';
  });
})();
