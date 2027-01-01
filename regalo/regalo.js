// Página de la guía de regalo. ?g=<guía> elige cuál se regala en esta publicación; ?k= es la llave de las pruebas.
(() => {
  const API = 'https://sydzfwwiruxqaxojymdz.supabase.co/functions/v1/guias-regalo';
  const PAGAR = 'https://buy.stripe.com/';
  const GRATIS = {
    'tu-perro-te-habla': ['Tu perro te habla', 'Aprende a leer las señales que ya te está enviando.'],
    'educar-sin-miedo': ['Educar sin miedo', 'Por qué tu perro merece otra forma de aprender.'],
  };
  const PAGO = [
    ['Mi cachorro muerde', 'guia_cachorro-muerde.png', '4gMeVcdGub190ux5CHdQQ00'],
    ['Mi perro ladra a otros perros', 'guia_ladra-otros-perros.png', '14AfZgbym9X5dhjc15dQQ03'],
    ['Mi perro llora cuando me voy', 'guia_llora-cuando-me-voy.png', 'aFaaEW8ma6KT7WZ1mrdQQ01'],
    ['Mi perro tiene miedo', 'guia_tiene-miedo.png', '4gM9AS7i65GP1yB0indQQ02'],
  ];
  const q = new URLSearchParams(location.search), g = GRATIS[q.get('g')] ? q.get('g') : 'tu-perro-te-habla';
  const $ = (id) => document.getElementById(id);
  $('titulo').textContent = GRATIS[g][0];
  $('sub').textContent = GRATIS[g][1] + ' Déjanos tu correo y te mandamos el enlace.';
  $('portada').src = `../guias/${g}.webp`;
  $('portada').alt = `Portada de la guía ${GRATIS[g][0]}`;
  const carta = (titulo, img, resto) => `<div class="card"><img src="${img}" alt="" loading="lazy">${titulo}${resto}</div>`;
  $('grid').innerHTML = Object.keys(GRATIS).filter((x) => x !== g).map((x) => carta(GRATIS[x][0], `../guias/${x}.webp`, '<a href="../guias/" target="_blank" rel="noopener">Verla en la web</a>')).join('')
    + PAGO.map(([t, img, id]) => carta(t, `../${img}`, `<p class="precio">5,90 €</p><a href="${PAGAR}${id}" target="_blank" rel="noopener">Comprar</a>`)).join('');
  $('f').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const b = $('b'), av = $('av'), correo = $('e').value.trim();
    b.disabled = true; av.textContent = '';
    try {
      const r = await (await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ a: 'pedir', k: q.get('k') || '', g, n: $('n').value, e: correo, c: $('c').checked }) })).json();
      if (r.estado === 'ok') {
        const d = document.createElement('div'); d.className = 'ok';
        d.innerHTML = '<b>Mira tu correo.</b><br>Te hemos enviado el enlace a <span></span>. Puede tardar un minuto; mira también en spam o en Promociones.';
        d.querySelector('span').textContent = correo; $('f').replaceWith(d); return;
      }
      av.textContent = { mal: 'Revisa que el correo esté bien escrito.', espera: 'Ya te lo hemos enviado. Mira en spam o prueba dentro de unos minutos.', limite: 'Ahora mismo no podemos enviar más. Prueba dentro de un rato.', cerrado: 'Esta página todavía está en pruebas.' }[r.estado] || 'No hemos podido enviarlo. Inténtalo de nuevo.';
    } catch (_e) { av.textContent = 'No hemos podido conectar. Inténtalo de nuevo.'; }
    b.disabled = false;
  });
})();
