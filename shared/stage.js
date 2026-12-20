// Sliders and color pickers with data-var set a CSS variable on <html>.
document.querySelectorAll("input[data-var]").forEach(input => {
  const set = () => document.documentElement.style.setProperty(input.dataset.var, input.value + (input.dataset.unit || ""));
  input.addEventListener("input", set); set();
});

// Shows a warning when this browser doesn't support the feature yet.
const warn = document.querySelector(".warn[data-supports]");
if (warn && !CSS.supports(warn.dataset.supports)) warn.hidden = false;
