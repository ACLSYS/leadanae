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
