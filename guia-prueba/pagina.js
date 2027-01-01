// Una página por guía, sin enseñar las demás. ?g=<guía>; ?k= es la llave de las pruebas.
(() => {
  const API = 'https://sydzfwwiruxqaxojymdz.supabase.co/functions/v1/guias-regalo';
  const GRATIS = {
    'tu-perro-te-habla': ['Tu perro te habla', 'Aprende a leer las señales que ya te está enviando.'],
    'educar-sin-miedo': ['Educar sin miedo', 'Por qué tu perro merece otra forma de aprender.'],
  };
  const PAGO = {
    'cachorro-muerde': ['Mi cachorro muerde', 'Por qué muerde tu cachorro y qué necesita aprender todavía. Una guía interactiva para entender el mordisqueo desde su desarrollo, sin castigos.', '4gMeVcdGub190ux5CHdQQ00'],
    'ladra-otros-perros': ['Mi perro ladra a otros perros', 'Qué te está diciendo tu perro cuando ladra a otros. Las claves para empezar a leerlo.', '14AfZgbym9X5dhjc15dQQ03'],
    'llora-cuando-me-voy': ['Mi perro llora cuando me voy', 'Qué siente tu perro cuando te vas y por qué no es un capricho. Entiende qué hay detrás de la angustia por separación.', 'aFaaEW8ma6KT7WZ1mrdQQ01'],
    'tiene-miedo': ['Mi perro tiene miedo', 'Cómo reconocer el miedo en tu perro y por qué acompañarlo no lo empeora. Las claves para entender qué le pasa y empezar a ayudarlo.', '4gM9AS7i65GP1yB0indQQ02'],
  };
  const q = new URLSearchParams(location.search), pedida = q.get('g');
  const g = Object.hasOwn(GRATIS, pedida) || Object.hasOwn(PAGO, pedida) ? pedida : 'tu-perro-te-habla';
  const esPago = Object.hasOwn(PAGO, g), [titulo, texto] = esPago ? PAGO[g] : GRATIS[g];
  const $ = (id) => document.getElementById(id);
  document.title = `${titulo} · Perros de la Isla`;
  $('eye').textContent = esPago ? 'Guía interactiva' : 'Guía interactiva gratis';
  $('titulo').textContent = titulo;
  $('sub').textContent = esPago ? texto : texto + ' Déjanos tu correo y te mandamos el enlace.';
  $('portada').src = esPago ? `../guia_${g}.png` : `../guias/${g}.webp`;
  $('portada').alt = `Portada de la guía ${titulo}`;
  if (esPago) { $('comprar').href = 'https://buy.stripe.com/' + PAGO[g][2]; $('pago').hidden = false;
    // Lanzamiento hasta el 1 de febrero de 2027 a las 00:00 de Madrid (23:00 UTC del 31). Stripe tiene que subir a la misma hora.
    if (Date.now() < Date.parse('2027-01-31T23:00:00Z')) { $('valor').textContent = '5,90 €'; document.querySelectorAll('.lanz').forEach((x) => { x.hidden = false; }); }
    return; }
  $('gratis').hidden = false;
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
