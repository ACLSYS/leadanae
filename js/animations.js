// animations.js — revela las secciones al hacer scroll
const elementos = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elementos.forEach(el => observer.observe(el));
} else {
  elementos.forEach(el => el.classList.add('visible'));
}

// Cuento: cada párrafo aparece completo, uno tras otro, mientras se va leyendo
(() => {
  const partes = document.querySelectorAll('.cuento .erase, .cuento .texto');
  if (!partes.length) return;
  if (!('IntersectionObserver' in window)) {
    partes.forEach(p => p.classList.add('leido'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('leido');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.35, rootMargin: '0px 0px -8% 0px' });
  partes.forEach(p => io.observe(p));
})();


// Carroza: llega rodando al entrar en pantalla (una sola vez)
(() => {
  const cierre = document.getElementById('cierre');
  if (!cierre) return;
  if (!('IntersectionObserver' in window)) { cierre.classList.add('animar'); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { cierre.classList.add('animar'); io.disconnect(); }
    });
  }, { threshold: 0.35 });
  io.observe(cierre);
})();
