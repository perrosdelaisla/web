// Calendario de las guías compradas: lo anotado se guarda con la compra y aparece en todos los aparatos del comprador.
// La guía sigue escribiendo en localStorage como siempre; aquí se ven esos cambios y se mandan. Sin conexión, esperan en una cola.
(() => {
    const N = window.PDLI_NOTAS; if (!N?.clave) return;
    const API = window.PDLI_GUIAS_API || 'https://sydzfwwiruxqaxojymdz.supabase.co/functions/v1/guias-acceso';
    const p = new URLSearchParams(location.search).get('p') || '', COLA = 'pdli-cola-' + p;
    const lee = (k) => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (_e) { return []; } };
    const original = Storage.prototype.setItem, pon = (k, v) => original.call(localStorage, k, JSON.stringify(v));
    const mapa = (l) => new Map(l.map((r) => [r.id, r]));
    // Al abrir manda lo guardado con la compra, más lo que este aparato no llegó a enviar.
    const m = mapa(N.marcas); for (const c of lee(COLA)) if (c.quita) m.delete(c.id); else m.set(c.id, c);
    try { pon(N.clave, [...m.values()]); } catch (_e) { return; }
    let enviando = false, espera = null;
    async function envia() {
        const l = lee(COLA).slice(0, 200); if (enviando || !l.length) return; enviando = true; let bien = false;
        try {
            const r = await fetch(API, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ a: 'anotar', p, t: localStorage.getItem('pdli-guia-' + p), l }) });
            if (r.ok) { pon(COLA, lee(COLA).slice(l.length)); bien = true; }
        } catch (_e) { /* sin conexión: queda en la cola */ }
        enviando = false; clearTimeout(espera); if (lee(COLA).length) espera = setTimeout(envia, bien ? 0 : 20000);
    }
    Storage.prototype.setItem = function (k, v) {
        if (this !== localStorage || k !== N.clave) return original.call(this, k, v);
        const antes = mapa(lee(k)); original.call(this, k, v); const ahora = mapa(lee(k)), c = [];
        for (const [id, r] of ahora) if (JSON.stringify(antes.get(id)) !== JSON.stringify(r)) c.push(r);
        for (const id of antes.keys()) if (!ahora.has(id)) c.push({ id, quita: true });
        if (c.length) { pon(COLA, [...lee(COLA), ...c]); envia(); }
    };
    addEventListener('online', envia); envia();
})();
