const formM=document.getElementById('formM');
const tablaM=document.getElementById('tablaM');
const selD=document.getElementById('duenoMasc');

function cargarD(){
 let d = JSON.parse(localStorage.getItem('duenos')||'[]');
 selD.innerHTML='';
 d.forEach(x=> selD.innerHTML+=`<option value="${x.id}">${x.nom}</option>`);
}
function cargarM(){
 let m = JSON.parse(localStorage.getItem('masc')||'[]');
 tablaM.innerHTML='<tr><th>ID</th><th>Nombre</th><th>Tipo</th></tr>';
 m.forEach(x=> tablaM.innerHTML+=
 `<tr><td>${x.id}</td><td>${x.nom}</td><td>${x.tipo}</td></tr>`);
}

formM.addEventListener('submit',e=>{
 e.preventDefault();
 let id=idMasc.value.trim();
 let nom=nomMasc.value.trim();
 let tipo=tipoMasc.value;
 let fecha=fechaMasc.value;
 let dueno=selD.value;
 if(!id||!nom||!tipo||!fecha||!dueno) return alert("Campos obligatorios");
 if(!/^[a-zA-Z]+$/.test(nom)) return alert("Nombre inválido");
 if(new Date(fecha)>new Date()) return alert("Fecha futura");

 let m = JSON.parse(localStorage.getItem('masc')||'[]');
 if(m.find(x=>x.id==id)) return alert("ID mascota repetido");

 m.push({id,nom,tipo,fecha,dueno});
 localStorage.setItem('masc',JSON.stringify(m));
 cargarM();
 formM.reset();
});

cargarD(); cargarM();
