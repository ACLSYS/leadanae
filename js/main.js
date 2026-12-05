// main.js — lee los datos del evento (#evento) y abre la bienvenida
try {
  window.evento = JSON.parse(document.getElementById('evento').textContent);
} catch (e) {
  window.evento = {};
}

const bienvenida = document.getElementById('bienvenida');
if (bienvenida) {
  // Mientras el sobre está cerrado no se puede hacer scroll
  document.documentElement.classList.add('bloqueado');
  bienvenida.addEventListener('click', () => {
    bienvenida.classList.add('oculta');
    document.documentElement.classList.remove('bloqueado');
    window.scrollTo(0, 0);
    // El toque del usuario permite iniciar la música
    if (window.iniciarMusica) window.iniciarMusica();
  }, { once: true });
}

// Saltar: abre la invitación sin la animación del libro
const saltar = document.getElementById('saltar');
if (saltar && bienvenida) {
  saltar.addEventListener('click', () => bienvenida.classList.add('rapido'));
}
