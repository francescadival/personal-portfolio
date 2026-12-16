const header = document.getElementById('siteHeader');
const links = [...document.querySelectorAll('[data-link]')];
const anchors = ['home', 'about', 'works', 'contact'].map(id => document.getElementById(id));
const headerH = () => header.getBoundingClientRect().height;

links.forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const target = document.getElementById(a.dataset.link);
  const top = target.getBoundingClientRect().top + window.scrollY - headerH();
  window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
  history.replaceState(null, '', '#' + a.dataset.link);
}));

function onScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 10);
  const line = headerH() + window.innerHeight * 0.3;
  let current = 'home';
  anchors.forEach(el => { if (el.getBoundingClientRect().top <= line) current = el.id; });
  links.forEach(a => a.classList.toggle('is-active', a.classList.contains('nav-link') && a.dataset.link === current));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();