// rsvp.js — confirmación: arma el mensaje y abre WhatsApp (no se guarda nada en ningún servidor)
const form = document.getElementById('rsvp-form');

if (form) {
  const $ = id => document.getElementById(id);
  const ev = window.evento || {};
  const reducirMov = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // WhatsApp: solo dígitos, con código de país (viene de data-whatsapp o del bloque #evento)
  const numero = String(form.dataset.whatsapp || ev.whatsapp || '').replace(/\D/g, '');
  const festejada = ev.festejada || 'Lea Danae';

  const btn = $('enviar'), nota = $('nota'), inputNombre = $('rsvp-nombre');

  function aviso(texto, tipo = '') {
    nota.textContent = texto;
    nota.dataset.tipo = tipo;
    nota.style.visibility = 'visible';
  }

  // Al elegir Sí/No se habilita el botón
  form.querySelectorAll('input[name="asiste"]').forEach(radio => {
    radio.addEventListener('change', () => {
      btn.disabled = false;
      nota.style.visibility = 'hidden';
    });
  });
  inputNombre.addEventListener('input', () => {
    if (nota.dataset.tipo === 'nombre') nota.style.visibility = 'hidden';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = inputNombre.value.trim().replace(/\s+/g, ' ').slice(0, 60);
    const asiste = form.querySelector('input[name="asiste"]:checked');

    if (!nombre) {
      aviso('Escribe tu nombre para continuar', 'nombre');
      inputNombre.focus();
      return;
    }
    if (!asiste) {
      aviso('Elige una opción para continuar');
      return;
    }

    const si = asiste.value === 'si';
    const extra = $('mensaje').value.trim();

    let mensaje = `Hola, confirmo mi respuesta para los XV años de ${festejada} (19 de diciembre).\n\n`;
    mensaje += `Nombre: ${nombre}\n`;
    mensaje += si ? 'Asistencia: Sí, ahí estaré' : 'Asistencia: No podré asistir';
    if (extra) mensaje += `\nMensaje: ${extra}`;

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    $('wa').href = url;

    $('gracias-titulo').textContent = si ? '¡Gracias, te esperamos!' : 'Gracias por avisarme';
    $('gracias-texto').textContent = si
      ? 'Si WhatsApp no se abrió, toca el botón verde.'
      : 'Lamento que no puedas acompañarme. Si WhatsApp no se abrió, toca el botón verde.';
    $('cal').hidden = !si;
    form.classList.add('listo');
    form.scrollIntoView({ behavior: reducirMov ? 'auto' : 'smooth', block: 'center' });

    // En móvil abre la app; si el navegador bloquea la ventana, navega directo
    const ventana = window.open(url, '_blank');
    if (!ventana) window.location.href = url;
  });

  $('cambiar').addEventListener('click', () => form.classList.remove('listo'));

  // ---------- Agregar al calendario (.ics) ----------
  $('cal').addEventListener('click', () => {
    const fmt = d => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const inicio = new Date(ev.fecha);
    if (isNaN(inicio)) return;
    const fin = ev.fin && !isNaN(new Date(ev.fin)) ? ev.fin : new Date(inicio.getTime() + 11 * 36e5);
    const lugar = (ev.ceremonia && ev.ceremonia.lugar) || '';
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//XV Lea Danae//ES', 'BEGIN:VEVENT',
      'UID:xv-lea-danae-2026@aclsys', `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(inicio)}`, `DTEND:${fmt(fin)}`,
      `SUMMARY:XV años de ${festejada}`,
      `LOCATION:${lugar}`,
      `DESCRIPTION:Misa ${(ev.ceremonia && ev.ceremonia.hora) || ''} · Recepción ${(ev.recepcion && ev.recepcion.hora) || ''}`,
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', `DESCRIPTION:Mañana son los XV de ${festejada}`, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');

    const urlIcs = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = urlIcs;
    a.download = 'xv-lea-danae.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(urlIcs), 2000);
  });

  // ---------- Inclinación 3D al tocar el encabezado (el scroll vertical sigue libre) ----------
  if (!reducirMov) {
    const cab = $('pase-cabeza');
    let abajo = false;
    const reset = () => {
      abajo = false; form.classList.remove('toca');
      form.style.setProperty('--rx', '0deg'); form.style.setProperty('--ry', '0deg');
      form.style.setProperty('--go', '0');
    };
    const mueve = e => {
      const r = form.getBoundingClientRect();
      const px = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
      const py = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
      form.style.setProperty('--ry', ((px - .5) * 18).toFixed(1) + 'deg');
      form.style.setProperty('--rx', ((.5 - py) * 22).toFixed(1) + 'deg');
      const c = cab.getBoundingClientRect();
      form.style.setProperty('--gx', (((e.clientX - c.left) / c.width) * 100).toFixed(0) + '%');
      form.style.setProperty('--gy', (((e.clientY - c.top) / c.height) * 100).toFixed(0) + '%');
      form.style.setProperty('--go', '1');
    };
    cab.addEventListener('pointerdown', e => { abajo = true; form.classList.add('toca'); mueve(e); });
    cab.addEventListener('pointermove', e => {
      if (abajo || e.pointerType === 'mouse') { form.classList.add('toca'); mueve(e); }
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev2 => cab.addEventListener(ev2, reset));
  }
}
