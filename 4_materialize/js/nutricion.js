(function () {
  var objetivos = {
    mantener: { factor: 1, proteinas: 25, carbohidratos: 45, grasas: 30 },
    perder: { factor: 0.9, proteinas: 30, carbohidratos: 45, grasas: 25 },
    ganar: { factor: 1.1, proteinas: 25, carbohidratos: 50, grasas: 25 }
  };
  var numero = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 0 });

  function calcular(edad, peso, altura, sexo, actividad, objetivo) {
    // Mifflin–St Jeor estima el gasto en reposo a partir de kg, cm y años.
    var constante = sexo === 'masculino' ? 5 : -161;
    var tmb = 10 * peso + 6.25 * altura - 5 * edad + constante;
    var calorias = tmb * actividad * objetivo.factor;
    return { tmb: tmb, calorias: calorias };
  }

  function mostrarMacro(id, calorias, porcentaje, kcalPorGramo) {
    var gramos = calorias * porcentaje / 100 / kcalPorGramo;
    document.getElementById(id).textContent = numero.format(gramos) + ' g · ' + porcentaje + ' %';
  }

  var form = document.getElementById('form-nutricion');
  var resultado = document.getElementById('nutri-resultado');
  form.addEventListener('input', function () { resultado.hidden = true; });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var datos = form.elements;
    var objetivo = objetivos[datos.objetivo.value];
    var calculo = calcular(
      datos.edad.valueAsNumber,
      datos.peso.valueAsNumber,
      datos.altura.valueAsNumber,
      datos.sexo.value,
      Number(datos.actividad.value),
      objetivo
    );
    document.getElementById('nutri-tmb').textContent = numero.format(calculo.tmb) + ' kcal/día';
    document.getElementById('nutri-calorias').textContent = numero.format(calculo.calorias) + ' kcal/día';
    mostrarMacro('nutri-proteinas', calculo.calorias, objetivo.proteinas, 4);
    mostrarMacro('nutri-carbohidratos', calculo.calorias, objetivo.carbohidratos, 4);
    mostrarMacro('nutri-grasas', calculo.calorias, objetivo.grasas, 9);
    resultado.hidden = false;
    document.getElementById('nutri-titulo-resultado').focus();
  });
})();
