const secciones = [...document.querySelectorAll(".pagina")];
const musica = document.getElementById("musica");
const boton = document.getElementById("activarAudio");

let audioHabilitado = false;
let cancionActual = null;

// Canciones por sección (0 = primera página, 4 = última)
const canciones = {
  0: "harvey.mp3",                     // Página 1
  1: "This-side-of-paradise.mp3",       // Página 2
  2: "This-side-of-paradise.mp3",       // Página 3
  3: "This-side-of-paradise.mp3",       // Página 4
  4: "Hes-my-man.mp3"                   // Página 5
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
  musica.volume = 0.45;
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
