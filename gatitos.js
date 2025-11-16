// Menú hamburguesa
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open-gato');
});

// Carrusel
const carrusel = document.getElementById("carrusel");
let velocidad = 1.5;

function autoScroll() {
  carrusel.scrollLeft += velocidad;
  if(carrusel.scrollLeft + carrusel.clientWidth >= carrusel.scrollWidth) {
    carrusel.scrollLeft = 0;
  }
}

setInterval(autoScroll, 16); // scroll suave

// Si quieres botones prev/next
const btnPrev = document.createElement("button");
btnPrev.textContent = "◀";
btnPrev.className = "btn-control-gato left-gato";

const btnNext = document.createElement("button");
btnNext.textContent = "▶";
btnNext.className = "btn-control-gato right-gato";

btnPrev.onclick = () => carrusel.scrollBy({ left: -300, behavior: "smooth" });
btnNext.onclick = () => carrusel.scrollBy({ left: 300, behavior: "smooth" });

const container = carrusel.parentElement.parentElement;
container.appendChild(btnPrev);
container.appendChild(btnNext);
