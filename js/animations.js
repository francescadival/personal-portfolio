// 1. Scrolling strips: clone the first set until the strip is always full.
document.querySelectorAll('[data-marquee]').forEach(track => {
  const set = track.firstElementChild;
  const period = parseFloat(getComputedStyle(track).getPropertyValue('--period'));
  const copies = Math.ceil(1440 / period) + 1;
  for (let i = 0; i < copies; i++) {
    const clone = set.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  }
});

// 2. Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('[data-reveal], [data-draw], .pop-in').forEach(el => io.observe(el));