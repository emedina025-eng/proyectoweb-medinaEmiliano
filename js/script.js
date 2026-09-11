/***** Javascript Es un lenguaje de programacion que nos permite
* hacer que nuestra pagina web sea interactiva y dinamica.
*/

// Este Script pertenece el desarrollo web de Restaurante Rodrigo, que tiene//
// los derechos de autor reservados a Emiliano Medina Gonzalez//
// Primero vamos a generar movimiento al carousel//

document.addEventListener('DOMContentLoaded', () => {
    const carouselTrack = document.getElementById('carouselTrack');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevButton = document.getElementById('carouselPrev');
    const nextButton = document.getElementById('carouselNext');
    const dotsContainer = document.getElementById('carouselDots');

    if (!carouselTrack || slides.length === 0) return;

    let currentSlide = 0;
    let autoPlay;

    // Crear dots
    dotsContainer.innerHTML = '';
    slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.classList.add("carousel-dot");
        if (index === 0) dot.classList.add("active");

        dot.addEventListener("click", () => {
            currentSlide = index;
            updateCarousel();
            restartAutoPlay();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".carousel-dot");

    function updateCarousel() {
        carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentSlide);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateCarousel();
    }

    function previousSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateCarousel();
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            nextSlide();
            restartAutoPlay();
        });
    }

    if (prevButton) {
        prevButton.addEventListener("click", () => {
            previousSlide();
            restartAutoPlay();
        });
    }

    function startAutoPlay() {
        autoPlay = setInterval(nextSlide, 4000);
    }

    function restartAutoPlay() {
        clearInterval(autoPlay);
        startAutoPlay();
    }

    startAutoPlay();
});