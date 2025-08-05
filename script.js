// Typing animation
const nameEl = document.getElementById("typing");
const text = "Kanishka Sharma";
let i = 0;
function typeWriter() {
  if (i < text.length) {
    nameEl.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 150);
  }
}
typeWriter();

// Back to Top button
const btn = document.getElementById("backToTop");
btn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Theme toggle
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

// Reveal sections on scroll
const sections = document.querySelectorAll('.content-box');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < triggerBottom) {
      section.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
