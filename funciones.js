const secciones = [...document.querySelectorAll(".pagina")];
const musica = document.getElementById("musica");
const boton = document.getElementById("activarAudio");

let audioHabilitado = false;
let cancionActual = null;

const canciones = {
  0: "Harvey.mp3",
  1: "Paradise.mp3",
  2: "Paradise.mp3",
  3: "Paradise.mp3",
  4: "Hes my man.mp3"   // ← con espacios, igual que el archivo
};

boton.addEventListener("click", () => {
  audioHabilitado = true;
  boton.textContent = "Música activada";
  boton.classList.add("activado");
  reproducirMusicaSegunPagina();
});

function cambiarMusica(nuevaCancion) {
  if (!audioHabilitado || nuevaCancion === cancionActual) return;

  cancionActual = nuevaCancion;
  musica.src = nuevaCancion;
  musica.volume = 0.5;
  musica.play().catch(() => {});
}

function reproducirMusicaSegunPagina() {
  if (!audioHabilitado) return;

  const centro = window.innerHeight * 0.55;
  const visible = secciones.find(s => {
    const r = s.getBoundingClientRect();
    return r.top <= centro && r.bottom >= centro;
  });

  if (!visible) return;

  const index = secciones.indexOf(visible);
  cambiarMusica(canciones[index]);
}

window.addEventListener("scroll", reproducirMusicaSegunPagina, { passive: true });
window.addEventListener("resize", reproducirMusicaSegunPagina);
