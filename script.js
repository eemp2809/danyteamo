const chapters = [...document.querySelectorAll(".chapter")];
const dots = [...document.querySelectorAll(".dot")];
const counter = document.getElementById("chapterCounter");
let current = 0;

function showChapter(index) {
  const next = Math.max(0, Math.min(chapters.length - 1, index));
  chapters[current].classList.remove("active");
  current = next;
  chapters[current].classList.add("active");
  dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
  window.scrollTo({top: 0, behavior: "smooth"});
}
document.querySelectorAll("[data-next]").forEach(button => button.addEventListener("click", () => showChapter(current + 1)));
document.querySelectorAll("[data-prev]").forEach(button => button.addEventListener("click", () => showChapter(current - 1)));
dots.forEach(dot => dot.addEventListener("click", () => showChapter(Number(dot.dataset.go))));
document.getElementById("restart").addEventListener("click", () => {
  document.getElementById("letterPaper").classList.remove("visible");
  document.getElementById("letterEnvelope").classList.remove("open");
  document.getElementById("finalWish").classList.remove("show");
  document.getElementById("openLetter").hidden = false;
  document.getElementById("letterText").textContent = "";
  typingStarted = false;
  showChapter(0);
});

// Galería emergente
const modal = document.getElementById("photoModal");
document.querySelectorAll(".memory-card").forEach(card => card.addEventListener("click", () => {
  document.getElementById("modalImg").src = card.dataset.photo;
  document.getElementById("modalTitle").textContent = card.dataset.title;
  document.getElementById("modalCopy").textContent = card.dataset.copy;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}));
function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("closePhoto").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

// Música: pega el enlace directo de la canción en Spotify en esta constante.
// El reproductor integrado necesita una URL de canción/track de Spotify.
const SPOTIFY_TRACK_URL = "";
const embed = document.getElementById("spotifyEmbed");
if (SPOTIFY_TRACK_URL.trim()) {
  const match = SPOTIFY_TRACK_URL.match(/track\/([a-zA-Z0-9]+)/);
  if (match) {
    const frame = document.createElement("iframe");
    frame.className = "spotify-frame";
    frame.src = `https://open.spotify.com/embed/track/${match[1]}?utm_source=generator&theme=0`;
    frame.title = "Reproductor de Pruébame a ti en Spotify";
    frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    frame.loading = "lazy";
    embed.replaceChildren(frame);
  }
}

// Carta: animación de escritura
const letter = `Dany, si llegaste hasta aquí, quiero que sepas que cada parte de esta página fue hecha pensando en ti.

A veces recuerdo cómo comenzó todo, cuando ni siquiera imaginábamos que terminaríamos siendo tan importantes el uno para el otro. Recuerdo nuestras primeras conversaciones, cuando comenzamos a confiar, cuando compartimos aquellas cosas que nos costaba contar y cuando poco a poco te convertiste en alguien con quien podía ser yo mismo.

Recuerdo aquella salida al cine, cuando estuvimos tan cerca de darnos un beso y ninguno se atrevió. También recuerdo nuestros TikToks en Isla Cautín, nuestras risas y cada momento en el que estuviste para mí cuando no estaba bien.

Quiero que sepas que nunca había sentido algo como lo que siento contigo. No quiero compararte con nadie, porque simplemente no hay nadie que ocupe tu lugar.

Me encanta la persona que eres, tu manera de ser y hasta esos pequeños detalles que probablemente ni siquiera notas.

No sé exactamente qué nos espera el próximo año, qué universidad nos tocará o qué caminos tendremos que recorrer, pero hay algo que tengo muy claro: quiero seguir creando recuerdos contigo.

Gracias por llegar a mi vida, por confiar en mí y por hacerme tan feliz.

Feliz Navidad, mi Dany. Espero que nunca dudes de lo muchísimo que te quiero.`;
let typingStarted = false;
document.getElementById("openLetter").addEventListener("click", () => {
  const envelope = document.getElementById("letterEnvelope");
  const paper = document.getElementById("letterPaper");
  const button = document.getElementById("openLetter");
  envelope.classList.add("open");
  paper.classList.add("visible");
  paper.setAttribute("aria-hidden", "false");
  button.hidden = true;
  document.getElementById("finalWish").classList.add("show");
  paper.scrollIntoView({behavior:"smooth", block:"start"});
  if (typingStarted) return;
  typingStarted = true;
  const target = document.getElementById("letterText");
  let i = 0;
  const timer = setInterval(() => {
    target.textContent += letter[i++];
    if (i >= letter.length) clearInterval(timer);
  }, 17);
});
