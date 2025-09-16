let amigos = [];

function agregarAmigo() {
  let input = document.getElementById('amigo');
  let nombre = input.value.trim();

  if (nombre === "") {
    alert("⚠️ Por favor, escribe el nombre de tu amigo.");
  } else {
    amigos.push(nombre);
    alert(`🎉 ${nombre} fue agregado a la lista de amigos.`);
  }

  input.value = '';
  obtenerListaAmigo();
}

function obtenerListaAmigo() {
  let listaAmigo = document.getElementById('listaAmigos');
  listaAmigo.innerHTML = '';

  if (amigos.length === 0) {
    listaAmigo.innerHTML = "<li>✨ Aún no agregaste amigos.</li>";
  } else {
    amigos.forEach((amigo, indice) => {
      let item = document.createElement("li");
      item.textContent = `${indice + 1}. ${amigo}`;
      listaAmigo.appendChild(item);
    });
  }
}

function sortearAmigo() {
  let cantidadAmigos = amigos.length;
  let resultadoHTML = document.querySelector("#resultado");

  if (cantidadAmigos === 0) {
    alert("⚠️ Agrega al menos un amigo antes de sortear.");
    resultadoHTML.innerHTML = "❌ No hay amigos para sortear.";
  } else {
    let indiceAmigo = Math.floor(Math.random() * cantidadAmigos);
    let amigoSorteado = amigos[indiceAmigo];
    resultadoHTML.innerHTML = `🎁 El amigo secreto es: <strong>${amigoSorteado}</strong> 🎁`;
  }
}
