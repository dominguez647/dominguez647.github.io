const slides = document.getElementById("slides");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const totalSlides = slides.children.length;
let index = 0;

function showSlide(i) {
    index = (i + totalSlides) % totalSlides;
    slides.style.transform = `translateX(-${index * 100}%)`;
}

prev.addEventListener("click", () => showSlide(index - 1));
next.addEventListener("click", () => showSlide(index + 1));