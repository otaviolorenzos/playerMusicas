// Mockando dados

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

//// Variáveis
// Midia
let musica = document.querySelector("audio");
let duracaoMusica = document.querySelector(".fim");
let nomeMusica = document.querySelector(".descricao h2");
let nomeArtista = document.querySelector(".descricao i");

// Imagens
let imagem = document.querySelector("img");

// De controle
let indexMusica = 0;
duracaoMusica.textContent = segundosParaMinutos(Math.floor(musica.duration));

//Botões
let btnPlay = document.querySelector(".botao-play");
let btnPause = document.querySelector(".botao-pause");
let btnAnterior = document.querySelector(".anterior");
let btnProxima = document.querySelector(".proxima");

//// Eventos
musica.addEventListener("timeupdate", atualizarBarra);

btnPlay.addEventListener("click", tocarMusica);
btnPause.addEventListener("click", pausarMusica);
btnAnterior.addEventListener("click", voltarMusica);
btnProxima.addEventListener("click", avancarMusica);

//// Estado Inicial
document.querySelector(".botao-pause").style.display = "none";
renderizarMusica(indexMusica);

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

function voltarMusica() {
  if (indexMusica > 0) {
    indexMusica--;
    renderizarMusica(indexMusica);
    zerarBarra();
  }
}

function avancarMusica() {
  if (indexMusica < musicas.length - 1) {
    indexMusica++;
    renderizarMusica(indexMusica);
    zerarBarra();
  }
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

function zerarBarra() {
  document.querySelector("progress").style.width = "0%";
  document.querySelector(".inicio").textContent = "0:00";
}

function segundosParaMinutos(segundos) {
  let campoMinuto = Math.floor(segundos / 60);
  let campoSegundos = segundos % 60;
  if (campoSegundos < 10) {
    campoSegundos = "0" + campoSegundos;
  }
  return campoMinuto + ":" + campoSegundos;
}
