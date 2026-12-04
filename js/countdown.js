// countdown.js — cuenta regresiva. La fecha sale de data-fecha en .regresiva (o de #evento).
(() => {
  const contenedor = document.querySelector('.regresiva');
  const elDias = document.getElementById('cnt-dias');
  const elHrs = document.getElementById('cnt-hrs');
  const elMin = document.getElementById('cnt-min');
  const elSeg = document.getElementById('cnt-seg');
  if (!elDias) return;

  const texto = (contenedor && contenedor.dataset.fecha) || (window.evento && window.evento.fecha);
  const fecha = new Date(texto);
  if (isNaN(fecha)) return;   // sin fecha válida, queda en 00

  const dos = n => String(n).padStart(2, '0');

  function actualizar() {
    const dif = Math.max(0, fecha - new Date());
    elDias.textContent = dos(Math.floor(dif / 864e5));
    if (elHrs) elHrs.textContent = dos(Math.floor((dif / 36e5) % 24));
    if (elMin) elMin.textContent = dos(Math.floor((dif / 6e4) % 60));
    if (elSeg) elSeg.textContent = dos(Math.floor((dif / 1000) % 60));
  }

  actualizar();
  setInterval(actualizar, 1000);
})();
