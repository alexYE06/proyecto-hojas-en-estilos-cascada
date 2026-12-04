if(!localStorage.getItem('powergym_planes')){
  localStorage.setItem('powergym_planes', JSON.stringify([
    {id:1,nombre:"Básico",precio:89,periodo:"/mes",popular:false,beneficios:["Acceso a 1 sede","Área de musculación","1 clase grupal por semana","App de registro"]},
    {id:2,nombre:"Pro",precio:129,periodo:"/mes",popular:true,beneficios:["Acceso a todas las sedes","Musculación + Cardio","Clases ilimitadas","1 evaluación física mensual","Rutina personalizada"]},
    {id:3,nombre:"VIP",precio:199,periodo:"/mes",popular:false,beneficios:["Todo lo del Pro","Entrenador personal 2x semana","Nutricionista","Sauna","Invitado gratis 1x mes"]}
  ]));
}
const planes = JSON.parse(localStorage.getItem('powergym_planes'));
document.getElementById('lista-planes').innerHTML = planes.map(p => `
  <div class="card ${p.popular ? 'popular' : ''}">
    ${p.popular ? '<div class="badge">Más popular ⭐</div>' : ''}
    <h2>${p.nombre}</h2><div class="precio">S/ ${p.precio}<span>${p.periodo}</span></div>
    <ul>${p.beneficios.map(b => `<li>${b}</li>`).join('')}</ul>
    <button class="btn" onclick="elegirPlan('${p.nombre}')">Elegir plan</button>
  </div>`).join('');
function elegirPlan(n){ alert(`Elegiste el plan ${n}`); document.getElementById('pase-form').scrollIntoView({behavior:'smooth'}); }
document.getElementById('pase-form').addEventListener('submit', e => {
  e.preventDefault();
  const nombre=document.getElementById('p-nombre').value, dni=document.getElementById('p-dni').value, sede=document.getElementById('p-sede').value;
  const codigo='PG-'+Math.random().toString(36).substring(2,7).toUpperCase();
  const t=document.getElementById('ticket'); t.style.display='block';
  t.innerHTML=`<h3>🎟️ PASE GRATUITO</h3><p><b>${nombre}</b> - DNI: ${dni}</p><p>Sede: ${sede}</p><h2>Código: ${codigo}</h2><p>Válido 1 día. Muéstralo en recepción.</p>`;
});
