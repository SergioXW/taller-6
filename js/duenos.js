const formD = document.getElementById('formD');
const tablaD = document.getElementById('tablaD');

function cargarD(){
 let data = JSON.parse(localStorage.getItem('duenos')||'[]');
 tablaD.innerHTML='<tr><th>ID</th><th>Nombre</th><th>Correo</th></tr>';
 data.forEach(d=>{
  tablaD.innerHTML+=`<tr><td>${d.id}</td><td>${d.nom}</td><td>${d.correo}</td></tr>`;
 });
}

formD.addEventListener('submit',e=>{
 e.preventDefault();
 let id=idDueno.value.trim();
 let nom=nomDueno.value.trim();
 let correo=correoDueno.value.trim();

 if(!id||!nom||!correo) return alert("Campos obligatorios");
 if(!/^[a-zA-Z ]+$/.test(nom)) return alert("Nombre inválido");
 if(!correo.includes('@')) return alert("Correo inválido");

 let data = JSON.parse(localStorage.getItem('duenos')||'[]');
 if(data.find(x=>x.id==id)) return alert("ID repetido");

 data.push({
  id, nom, correo,
  tel:telDueno.value.trim(),
  dir:dirDueno.value.trim()
 });

 localStorage.setItem('duenos',JSON.stringify(data));
 cargarD();
 formD.reset();
});

cargarD();
