// effects.js — pétalos y destellos al abrir el sobre (se omite con "reducir movimiento")
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof Element.prototype.animate !== 'function') return;

  const bienvenida = document.getElementById('bienvenida');
  const sello = document.querySelector('.sello');
  if (!bienvenida || !sello) return;

  const colores = ['#FAD8D8', '#D99A9D', '#FFF4E8', '#C6A36A'];

  function petalos(x, y, n) {
    for (let k = 0; k < n; k++) {
      const s = document.createElement('span');
      s.setAttribute('aria-hidden', 'true');
      Object.assign(s.style, {
        position: 'fixed', zIndex: 30, left: x + 'px', top: y + 'px',
        width: '10px', height: '14px', borderRadius: '70% 0 70% 0',
        background: colores[k % colores.length], pointerEvents: 'none'
      });
      document.body.appendChild(s);
      const ang = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 110;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
      const caida = 90 + Math.random() * 120;
      const rot = Math.random() * 360 - 180;
      s.animate([
        { transform: 'translate(-50%,-50%) scale(.4) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1) rotate(${rot / 2}deg)`, opacity: 1, offset: .45 },
        { transform: `translate(calc(-50% + ${dx * 1.1}px),calc(-50% + ${dy + caida}px)) scale(.6) rotate(${rot}deg)`, opacity: 0 }
      ], { duration: 1400 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' })
        .onfinish = () => s.remove();
    }
  }

  bienvenida.addEventListener('click', () => {
    const r = sello.getBoundingClientRect();
    petalos(r.left + r.width / 2, r.top + r.height / 2, 28);
  }, { once: true });
})();
