const secciones = [...document.querySelectorAll(".pagina")];
const reproductor = document.getElementById("reproductor");
const boton = document.getElementById("activarAudio");
let audioHabilitado = false;
let paginaActiva = null;
let pausaManual = false;

// Los navegadores suelen exigir un primer toque antes de permitir audio con sonido.
boton.addEventListener("click", () => {
  audioHabilitado = true;
  pausaManual = false;
  boton.textContent = "Narración activada";
  boton.classList.add("activado");
  reproducirSeccionVisible();
});

function reproducirSeccionVisible() {
  if (!audioHabilitado || pausaManual) return;
  const centro = window.innerHeight * 0.55;
  let visible = secciones.find(s => {
    const r = s.getBoundingClientRect();
    return r.top <= centro && r.bottom >= centro;
  });
  if (!visible || visible === paginaActiva) return;

  const archivo = visible.dataset.audio;
  paginaActiva = visible;
  if (!archivo) return;

  reproductor.pause();
  reproductor.src = archivo;
  reproductor.currentTime = 0;
  reproductor.play().catch(() => {
    boton.textContent = "Toca para permitir la narración";
    audioHabilitado = false;
  });
}

window.addEventListener("scroll", reproducirSeccionVisible, {passive:true});
window.addEventListener("resize", reproducirSeccionVisible);
reproductor.addEventListener("ended", () => { /* espera a que el lector avance */ });
