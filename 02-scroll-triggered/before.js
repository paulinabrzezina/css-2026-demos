// BEFORE: IntersectionObserver toggles a class
const phone = document.querySelector(".before .phone");

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    entry.target.classList.toggle("visible", entry.isIntersecting);
  }
}, { root: phone, threshold: 0.5 });

phone.querySelectorAll(".card").forEach((card) => observer.observe(card));
