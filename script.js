let musicas = [
  {
    titulo: "Guitar solo",
    artista: "Carlos",
    src: "musicas/a.mp3",
    img: "imagens/a.jpg",
  },
  {
    titulo: "Samba Raiz",
    artista: "Lindo",
    src: "musicas/b.mp3",
    img: "imagens/b.jpg",
  },
  {
    titulo: "Qualquer",
    artista: "Bello",
    src: "musicas/c.mp3",
    img: "imagens/c.jpg",
  },
];

document.querySelector(".botao-pause").style.display = "none";

let musica = document.querySelector("audio");
let indexMusica = 0;
let duracaoMusica = document.querySelector(".fim");
let imagem = document.querySelector("img");
let nomeMusica = document.querySelector(".descricao h2");
let nomeArtista = document.querySelector(".descricao i");

renderizarMusica(indexMusica);

duracaoMusica.textContent = segundosParaMinutos(Math.floor(musica.duration));

// Eventos

document.querySelector(".botao-play").addEventListener("click", tocarMusica);
document.querySelector(".botao-pause").addEventListener("click", pausarMusica);
musica.addEventListener("timeupdate", atualizarBarra);

document.querySelector(".anterior").addEventListener("click", () => {
  if (indexMusica > 0) {
    indexMusica--;
    renderizarMusica(indexMusica);
  }
});
document.querySelector(".proxima").addEventListener("click", () => {
  if ((indexMusica < musicas.length-1)) {
    indexMusica++;
    renderizarMusica(indexMusica);
  }
});

// Funções

function renderizarMusica(index) {
  pausarMusica();
  musica.setAttribute("src", musicas[index].src);
  musica.addEventListener("loadeddata", () => {
    nomeMusica.textContent = musicas[index].titulo;
    nomeArtista.textContent = musicas[index].artista;
    imagem.src = musicas[index].img;
    duracaoMusica.textContent = segundosParaMinutos(
      Math.floor(musica.duration),
    );
  });
}

function tocarMusica() {
  musica.play();
  document.querySelector(".botao-pause").style.display = "block";
  document.querySelector(".botao-play").style.display = "none";
}

function pausarMusica() {
  musica.pause();
  document.querySelector(".botao-pause").style.display = "none";
  document.querySelector(".botao-play").style.display = "block";
}

function atualizarBarra() {
  let barra = document.querySelector("progress");
  barra.style.width =
    Math.floor((musica.currentTime / musica.duration) * 100) + "%";
  let tempoDecorrido = document.querySelector(".inicio");
  tempoDecorrido.textContent = segundosParaMinutos(
    Math.floor(musica.currentTime),
  );
}

function segundosParaMinutos(segundos) {
  let campoMinuto = Math.floor(segundos / 60);
  let campoSegundos = segundos % 60;
  if (campoSegundos < 10) {
    campoSegundos = "0" + campoSegundos;
  }
  return campoMinuto + ":" + campoSegundos;
}
