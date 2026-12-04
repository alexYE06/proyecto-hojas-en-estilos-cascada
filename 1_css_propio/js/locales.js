if(!localStorage.getItem('powergym_locales')){
  localStorage.setItem('powergym_locales', JSON.stringify([
    {id:1,nombre:"PowerGym San Miguel",direccion:"Av. La Marina 1234, San Miguel",horario:"Lun a Sáb: 6am - 10pm | Dom: 8am - 2pm",servicios:["Musculación","Cardio","Funcional","Sauna"],mapa:"https://www.google.com/maps?q=Av.+La+Marina+San+Miguel&output=embed"},
    {id:2,nombre:"PowerGym Miraflores",direccion:"Av. Larco 456, Miraflores",horario:"Lun a Sáb: 6am - 11pm | Dom: 8am - 2pm",servicios:["Musculación","Crossfit","Funcional","Nutrición"],mapa:"https://www.google.com/maps?q=Av.+Larco+Miraflores&output=embed"},
    {id:3,nombre:"PowerGym Surco",direccion:"Av. Benavides 789, Surco",horario:"Lun a Sáb: 5am - 10pm | Dom: 9am - 1pm",servicios:["Musculación","Cardio","Spinning","Box"],mapa:"https://www.google.com/maps?q=Av.+Benavides+Surco&output=embed"}
  ]));
}
const locales=JSON.parse(localStorage.getItem('powergym_locales'));
document.getElementById('lista-locales').innerHTML=locales.map(l=>`
  <div class="card"><h2>${l.nombre}</h2><p>📍 ${l.direccion}</p><p>🕒 ${l.horario}</p><p>${l.servicios.map(s=>`<span class="tag">${s}</span>`).join('')}</p>
  <div class="mapa"><iframe src="${l.mapa}"></iframe></div>
  <button class="btn btn-outline" onclick="location.href='planes.html'">Quiero mi pase gratis aquí</button></div>`).join('');
