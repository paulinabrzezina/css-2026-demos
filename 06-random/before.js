// BEFORE: JavaScript sets a random inline style on every star
document.querySelectorAll(".before .star").forEach((star) => {
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.scale = 0.4 + Math.random() * 0.9;
  star.style.animationDelay = Math.random() * 3 + "s";
});
