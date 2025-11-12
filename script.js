const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");
const cartaOverlay = document.getElementById("cartaOverlay");
const btnCerrarCarta = document.getElementById("btnCerrarCarta");

let noScale = 1;
let siScale = 1;
let moveCount = 0;

// mueve el "No" cada vez que pases por encima
btnNo.addEventListener("mouseenter", (e) => {
  moveCount++;
  const container = btnNo.parentElement;
  const rect = container.getBoundingClientRect();

  const maxX = rect.width / 2 - 40;
  const maxY = rect.height / 2 - 10;

  const randomX = (Math.random() * 2 - 1) * maxX;
  const randomY = (Math.random() * 2 - 1) * maxY;

  // Escala el "No" hacia abajo y el "Sí" hacia arriba
  noScale = Math.max(0.4, noScale - 0.07);
  siScale = Math.min(1.8, siScale + 0.08);

  btnNo.style.transform = `translate(${randomX}px, ${randomY}px) scale(${noScale})`;
  btnSi.style.transform = `scale(${siScale})`;

  // corazones flotando
  spawnHeart(btnSi);

  // Después de muchos intentos, deja el NO ultra chiquito 🤭
  if (moveCount > 10) {
    noScale = 0.4;
    btnNo.style.transform = `translate(${randomX}px, ${randomY}px) scale(${noScale})`;
  }
});

// Si acaso logra hacer click en "No", lo ignoramos y lo movemos 😈
btnNo.addEventListener("click", (e) => {
  e.preventDefault();
  btnNo.dispatchEvent(new Event("mouseenter"));
});

// Cuando dice que SÍ
btnSi.addEventListener("click", () => {
  cartaOverlay.classList.add("show");
  // muchos corazones por el sí
  for (let i = 0; i < 5; i++) {
    setTimeout(() => spawnHeart(btnSi), i * 120);
  }
});

// Cerrar carta
btnCerrarCarta.addEventListener("click", () => {
  cartaOverlay.classList.remove("show");
});

// Cerrar carta al hacer click fuera
cartaOverlay.addEventListener("click", (e) => {
  if (e.target === cartaOverlay) {
    cartaOverlay.classList.remove("show");
  }
});

// Corazón flotante bonito
function spawnHeart(target) {
  const rect = target.getBoundingClientRect();
  const heart = document.createElement("div");
  heart.classList.add("floating-heart");
  heart.textContent = "💖";

  const x = rect.left + rect.width / 2 + (Math.random() * 40 - 20);
  const y = rect.top + rect.height / 2;

  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1200);
}
// corazones flotando en el fondo 🩷
function corazonesFondo() {
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");
    heart.textContent = "💖";
  
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";
    heart.style.fontSize = (Math.random() * 22 + 14) + "px";
    heart.style.opacity = 0.8;
  
    document.body.appendChild(heart);
  
    const duration = Math.random() * 2000 + 2000;
  
    heart.animate(
      [
        { transform: "translateY(0)", opacity: 1 },
        { transform: `translateY(-${window.innerHeight}px)`, opacity: 0 }
      ],
      {
        duration: duration,
        easing: "ease-out"
      }
    );
  
    setTimeout(() => heart.remove(), duration);
  }
  
  // lanzar corazones cada 300ms
  setInterval(corazonesFondo, 300);
  