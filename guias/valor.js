// Valor de las guías de pago: 9,90 € desde el 1 de febrero de 2027 a las 00:00 de Madrid (decidido por Carlos el 01/01/2027).
// Cambia a la vez lo que se lee y el enlace de pago, que cobra ese mismo valor. Hasta ese momento no toca nada.
// Va al final de la página, después del script que pinta los botones. Para retrasarlo o volver atrás: cambiar DESDE.
// ?valor=febrero enseña cómo queda, para revisarlo antes.
(() => {
  const DESDE = Date.parse('2027-02-01T00:00:00+01:00');
  const NUEVOS = {
    '4gMeVcdGub190ux5CHdQQ00': 'dRm00i6e24CL6SVc15dQQ04', // Mi cachorro muerde
    '14AfZgbym9X5dhjc15dQQ03': 'fZufZg45Ufhpgtv9SXdQQ05', // Mi perro ladra a otros perros
    'aFaaEW8ma6KT7WZ1mrdQQ01': '8x228q8ma1qzfprc15dQQ07', // Mi perro llora cuando me voy
    '4gM9AS7i65GP1yB0indQQ02': '6oU4gyfOCd9h6SV5CHdQQ08', // Mi perro tiene miedo
  };
  const pon = () => {
    document.querySelectorAll('a[href^="https://buy.stripe.com/"]').forEach((a) => {
      const u = new URL(a.href), n = NUEVOS[u.pathname.slice(1)]; if (!n) return;
      u.pathname = '/' + n; a.href = u.href;
    });
    document.querySelectorAll('.guia-valor, .precio, #valor').forEach((x) => { if (x.textContent.trim() === '5,90 €') x.textContent = '9,90 €'; });
    document.querySelectorAll('.lanz').forEach((x) => { x.hidden = true; });
    // El pack se queda en 17,70 € mientras no se decida otra cosa: cambia lo que se ahorra, no lo que vale.
    const p = document.getElementById('pack-ahorro'); if (p) p.innerHTML = 'Sueltas suman 39,60 €; juntas, <b>ahorras 21,90 €</b>.';
  };
  const falta = DESDE - Date.now();
  if (falta <= 0 || new URLSearchParams(location.search).get('valor') === 'febrero') pon();
  else if (falta < 864e5) setTimeout(pon, falta); // página abierta la noche del cambio
})();
