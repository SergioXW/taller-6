const tablaL=document.getElementById('tablaL');

function cargar(){
 let d = JSON.parse(localStorage.getItem('duenos')||'[]');
 let m = JSON.parse(localStorage.getItem('masc')||'[]');

 tablaL.innerHTML='<tr><th>Dueño</th><th>Mascota</th><th>Tipo</th><th>Nacimiento</th></tr>';

 m.forEach(x=>{
  let du = d.find(z=>z.id==x.dueno);
  tablaL.innerHTML += `<tr><td>${du?du.nom:''}</td><td>${x.nom}</td><td>${x.tipo}</td><td>${x.fecha}</td></tr>`;
 });
}
cargar();
