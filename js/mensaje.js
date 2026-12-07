/* mensaje.js — aparición párrafo por párrafo del mensaje (#cuento).
   Independiente de animations.js. Si falla, el texto queda visible. */
(function () {
  var cont = document.querySelector('#cuento .xv-msg');
  if (!cont) return;
  var items = Array.prototype.slice.call(cont.children);
  var reducido = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reducido) {
    items.forEach(function (el) { el.classList.add('leido'); });
    return;
  }
  document.documentElement.classList.add('msg-anim');

  var io = new IntersectionObserver(function (entradas) {
    var visibles = entradas.filter(function (e) { return e.isIntersecting; })
      .sort(function (a, b) { return items.indexOf(a.target) - items.indexOf(b.target); });
    visibles.forEach(function (e, i) {
      io.unobserve(e.target);
      setTimeout(function () { e.target.classList.add('leido'); }, i * 450);
    });
  }, { threshold: 0.3, rootMargin: '0px 0px -8% 0px' });

  items.forEach(function (el) { io.observe(el); });
})();
