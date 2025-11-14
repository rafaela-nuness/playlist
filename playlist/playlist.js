


let playlist = [];

// Mostrar a parte da playlist
const startBtn = document.getElementById("startBtn");
const appSection = document.getElementById("appSection");

startBtn.onclick = function() {
  appSection.style.display = "block"; // Mostra a parte de baixo
};




// Atualiza a lista
function atualizarLista() {
  const lista = document.getElementById("musicList");
  const totalPlaylist = document.getElementById("totalCountPlaylist");

  lista.innerHTML = "";

  if (playlist.length === 0) {
    lista.textContent = "Sua playlist está vazia";
  } else {
     let texto = "";

     let i = 0;
     while (i < playlist.length) {
       texto += playlist[i].name + " - " + playlist[i].artist + "\n";
       i++;
     }

     lista.textContent = texto;
  }

  totalPlaylist.textContent = playlist.length + " música(s)";
}





// Adicionar música
function adicionarMusica() {
  const nome = document.getElementById("musicName").value;
  const artista = document.getElementById("artistName").value;

  if (nome === "" || artista === "") {
    alert("Preencha todos os campos!");
    return;
  }

  playlist.push({ name: nome, artist: artista });

  document.getElementById("musicName").value = "";
  document.getElementById("artistName").value = "";

  atualizarLista();
}





// Remover última música
function removerUltima() {
  if (playlist.length === 0) {
    alert("A playlist está vazia!");
    return;
  }

  const removida = playlist.pop();
  alert('Removida: "' + removida.name + '" de ' + removida.artist);
  atualizarLista();
}





// Mostrar nomes das músicas
function mostrarNomes() {
  const info = document.getElementById("infoDisplay");

  if (playlist.length === 0) {
    info.textContent = "Nenhuma música na playlist.";
  } else {
        let texto = "Músicas: ";
        let i = 0; 

    while (i < playlist.length) {
      texto += playlist[i].name;

      if (i < playlist.length - 1) {
        texto += ", "; 
      }

      i++;
    }
    info.textContent = texto;
  }
}








// Filtrar por artista
function filtrarArtista() {
  const artista = document.getElementById("filterArtist").value.toLowerCase();
  const filtroDisplay = document.getElementById("filterDisplay");
  const totalFilter = document.getElementById("totalCountFilter");

  if (artista === "") {
    filtroDisplay.textContent = "Digite um artista para filtrar!";
    totalFilter.textContent = "";
    return;
  }

  const filtradas = playlist.filter(musica => musica.artist.toLowerCase().includes(artista));

  if (filtradas.length === 0) {
    filtroDisplay.textContent = "Nenhuma música encontrada para esse artista.";
  } else {
    filtroDisplay.textContent = filtradas.map(m => m.name + " - " + m.artist).join("\n");
  }

  totalFilter.textContent = filtradas.length + " música(s) encontrada(s)";
}





// Eventos dos botões
document.getElementById("addBtn").onclick = adicionarMusica;
document.getElementById("removeBtn").onclick = removerUltima;
document.getElementById("showNamesBtn").onclick = mostrarNomes;
document.getElementById("countBtn").onclick = atualizarLista;
document.getElementById("filterBtn").onclick = filtrarArtista;


// Começa escondendo a seção de playlist
appSection.style.display = "none";
