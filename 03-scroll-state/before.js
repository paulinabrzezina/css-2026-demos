// BEFORE: listen to scroll and remember the last position
const phone = document.querySelector(".before .phone");
let lastY = 0;

phone.addEventListener("scroll", () => {
  const y = phone.scrollTop;
  phone.classList.toggle("scrolled-down", y > lastY);
  lastY = y;
});
