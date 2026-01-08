/* =====================
   SECTION REVEAL
===================== */
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    { threshold: 0.2 }
);

sections.forEach(section => observer.observe(section));

// Gallary slider 
const track = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slider-track img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;

function updateSlider() {
    track.style.transform = `translateX(-${index * 100}%)`;
}

nextBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    updateSlider();
});

prevBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    updateSlider();
});

// Auto slide 
e
setInterval(() => {
    index = (index + 1) % slides.length;
    updateSlider();
}, 4000);
