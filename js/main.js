// Scales the 1440px design to the window width so it matches Figma on any desktop screen.
const DESIGN_WIDTH = 1440;
function setScale() {
  const w = document.documentElement.clientWidth || window.innerWidth;
  document.documentElement.style.setProperty('--s', (w / DESIGN_WIDTH).toFixed(5));
}
setScale();
new ResizeObserver(setScale).observe(document.documentElement);