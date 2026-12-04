(function () {
  var formImc = document.getElementById('form-imc');
  if (!formImc) return;

  formImc.addEventListener('submit', function (e) {
    e.preventDefault();
    var peso = parseFloat(document.getElementById('imc-peso').value);
    var alturaCm = parseFloat(document.getElementById('imc-altura').value);
    var objetivo = document.getElementById('imc-objetivo').value;
    if (!peso || !alturaCm || peso <= 0 || alturaCm <= 0) return;

    var alturaM = alturaCm / 100;
    var imc = peso / (alturaM * alturaM);
    var imcRedondeado = imc.toFixed(1);

    var categoria = '';
    var badgeClass = '';
    var barClass = '';
    var porcentaje = 0;
    var entrenamiento = '';
    var frecuencia = '';
    var duracion = '';
    var resumen = '';

    if (imc < 18.5) {
      categoria = 'Bajo peso';
      badgeClass = 'bg-info text-dark';
      barClass = 'bg-info';
      porcentaje = 25;
      entrenamiento = 'Musculación e Hipertrofia';
      frecuencia = '4 días / semana · 1 vez al día';
      duracion = '50 - 60 min por sesión';
      resumen = 'Prioriza ejercicios compuestos con cargas progresivas y descanso adecuado para ganar masa muscular.';
    } else if (imc < 25) {
      categoria = 'Peso normal';
      badgeClass = 'bg-success';
      barClass = 'bg-success';
      porcentaje = 50;
      entrenamiento = objetivo === 'fuerza' ? 'Musculación + Fuerza' : 'Funcional + Musculación';
      frecuencia = '4 a 5 días / semana · 1 vez al día';
      duracion = '60 min por sesión';
      resumen = 'Excelente base física. Combina entrenamiento de fuerza con sesiones funcionales para mantener rendimiento.';
    } else if (imc < 30) {
      categoria = 'Sobrepeso';
      badgeClass = 'bg-warning text-dark';
      barClass = 'bg-warning';
      porcentaje = 75;
      entrenamiento = 'Cardio HIIT + Fuerza';
      frecuencia = '5 días / semana · 1 vez al día';
      duracion = '45 - 60 min por sesión';
      resumen = 'Alterna circuitos metabólicos y cardio moderado con pesas para acelerar la pérdida de grasa.';
    } else {
      categoria = 'Obesidad';
      badgeClass = 'bg-danger';
      barClass = 'bg-danger';
      porcentaje = 100;
      entrenamiento = 'Cardio Bajo Impacto + Personalizado';
      frecuencia = '3 a 4 días / semana · 1 vez al día';
      duracion = '40 - 45 min por sesión';
      resumen = 'Inicia con caminata inclinada, bicicleta y rutinas guiadas de baja carga articular.';
    }

    document.getElementById('imc-numero').textContent = imcRedondeado;
    var badge = document.getElementById('imc-badge');
    badge.textContent = categoria;
    badge.className = 'badge rounded-pill fs-6 ' + badgeClass;

    var barra = document.getElementById('imc-barra-fill');
    barra.style.width = porcentaje + '%';
    barra.className = 'progress-bar progress-bar-striped progress-bar-animated ' + barClass;

    document.getElementById('dash-entrenamiento').textContent = entrenamiento;
    document.getElementById('dash-frecuencia').textContent = frecuencia;
    document.getElementById('dash-duracion').textContent = duracion;
    document.getElementById('imc-consejo').textContent = resumen;
    document.getElementById('imc-dashboard').classList.remove('d-none');
  });
})();
