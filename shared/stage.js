// Sliders and color pickers with data-var set a CSS variable on <html>.
document.querySelectorAll("input[data-var]").forEach(input => {
  const set = () => document.documentElement.style.setProperty(input.dataset.var, input.value + (input.dataset.unit || ""));
  input.addEventListener("input", set); set();
});

// Copy buttons next to the code.
document.querySelectorAll("[data-copy]").forEach(btn => btn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(btn.closest("figure").querySelector("code").textContent);
  btn.textContent = "Copied"; setTimeout(() => (btn.textContent = "Copy"), 1500);
}));

// Shows a warning when this browser doesn't support the feature yet.
const warn = document.querySelector(".warn[data-supports]");
if (warn && !CSS.supports(warn.dataset.supports)) warn.hidden = false;
