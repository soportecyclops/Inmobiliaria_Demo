/* "Tasá tu propiedad": barrio + tipo + estado + m² → rango orientativo y tasación formal con el tasador. */
const BARRIO = { caballito: { n: 'Caballito', usd: 2350, alq: 9800 }, crespo: { n: 'Villa Crespo', usd: 2250, alq: 9500 }, almagro: { n: 'Almagro', usd: 2150, alq: 9000 }, flores: { n: 'Flores', usd: 1750, alq: 7600 } };
const TIPO = { depto: { n: 'Departamento', f: 1, pro: 'julian' }, ph: { n: 'PH', f: 1.08, pro: 'julian' }, casa: { n: 'Casa', f: 1.04, pro: 'julian' } };
const ESTADO = { nuevo: { n: 'a estrenar o reciclado', f: 1.12 }, bueno: { n: 'buen estado', f: 1 }, reciclar: { n: 'a reciclar', f: 0.82 } };
const fmt = (n) => Math.round(n).toLocaleString('es-AR');
const redond = (n, p) => Math.round(n / p) * p;

const SVG = `
<svg class="tasa-svg" viewBox="0 0 520 280" role="img" aria-labelledby="ts-t" focusable="false">
  <title id="ts-t">Plano proporcional a la superficie y rango estimado</title>
  <rect id="plano" x="260" y="120" width="120" height="80" rx="3" fill="none" stroke="#e29a63" stroke-width="2.5"/>
  <g id="plano-int" stroke="#e29a63" stroke-width="1.5" opacity=".55"></g>
  <text id="plano-m2" x="260" y="167" text-anchor="middle" class="t-m2">70 m²</text>
  <text id="plano-v" x="260" y="38" text-anchor="middle" class="t-v">USD 0</text>
  <text x="260" y="58" text-anchor="middle" class="t-s">rango orientativo de venta</text>
  <rect x="60" y="248" width="400" height="6" rx="3" fill="#2d343a"/>
  <rect id="banda" x="200" y="248" width="120" height="6" rx="3" fill="#e29a63"/>
  <circle id="medio" cx="260" cy="251" r="7" fill="#fdfcfa" stroke="#e29a63" stroke-width="3"/>
</svg>`;

export function iniciarTasacion({ gsap: g, turnero, irA, quieto }) {
  const raiz = document.getElementById('armar'); if (!raiz) return;
  raiz.querySelector('.armar__escena').insertAdjacentHTML('afterbegin', SVG);
  const $ = (s) => raiz.querySelector(s);
  const sel = { barrio: 'caballito', tipo: 'depto', estado: 'bueno' };
  const m2 = $('#m2'), plano = $('#plano'), int = $('#plano-int'), banda = $('#banda'), medio = $('#medio');
  const NS = 'http://www.w3.org/2000/svg';
  const cur = { w: 120, h: 80, x0: 200, w0: 120, c: 260 };
  function dibujar() {
    plano.setAttribute('x', 260 - cur.w / 2); plano.setAttribute('y', 130 - cur.h / 2 + 20); plano.setAttribute('width', cur.w); plano.setAttribute('height', cur.h);
    int.innerHTML = '';
    const x = 260 - cur.w / 2, y = 150 - cur.h / 2, div = (x1, y1, x2, y2) => { const l = document.createElementNS(NS, 'line'); l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); int.appendChild(l); };
    div(x + cur.w * 0.4, y, x + cur.w * 0.4, y + cur.h * 0.55); div(x, y + cur.h * 0.55, x + cur.w * 0.65, y + cur.h * 0.55); div(x + cur.w * 0.65, y + cur.h * 0.55, x + cur.w * 0.65, y + cur.h);
    banda.setAttribute('x', cur.x0); banda.setAttribute('width', cur.w0); medio.setAttribute('cx', cur.c);
  }
  function pintar() {
    const b = BARRIO[sel.barrio], t = TIPO[sel.tipo], e = ESTADO[sel.estado], s = +m2.value;
    const venta = s * b.usd * t.f * e.f, ini = redond(venta * 0.92, 1000), fin = redond(venta * 1.08, 1000);
    const alq = s * b.alq * t.f * e.f, aini = redond(alq * 0.9, 10000), afin = redond(alq * 1.1, 10000);
    $('#m2-v').textContent = s + ' m²'; $('#plano-m2').textContent = s + ' m²';
    $('#plano-v').textContent = 'USD ' + fmt(ini) + ' – ' + fmt(fin);
    const aw = 60 + (s - 25) / 195 * 140, ah = aw * 0.68;
    const px = 60 + Math.min(1, Math.max(0, (venta - 40000) / 460000)) * 400, pw = Math.max(30, 400 * 0.16 * (1 + 0)); 
    const tgt = { w: aw, h: ah, x0: Math.min(430, Math.max(60, px - pw / 2)), w0: pw, c: Math.min(460, Math.max(60, px)) };
    if (quieto) Object.assign(cur, tgt), dibujar(); else g.to(cur, { ...tgt, duration: 0.6, ease: 'power3.out', onUpdate: dibujar });
    $('#armar-lectura').innerHTML =
      '<li><b>Venta</b><span>USD ' + fmt(ini) + ' a ' + fmt(fin) + ' <em>' + t.n + ' en ' + b.n + ', ' + e.n + '</em></span></li>' +
      '<li><b>Alquiler</b><span>$' + fmt(aini) + ' a $' + fmt(afin) + ' por mes <em>orientativo</em></span></li>' +
      '<li><b>Ojo</b><span>Es una estimación de ejemplo. La tasación real se hace en la propiedad, con operaciones cerradas.</span></li>';
    const btn = $('#armar-reservar'); btn.dataset.pro = t.pro;
    btn.dataset.nota = 'Tasación: ' + t.n + ' en ' + b.n + ', ' + s + ' m², ' + e.n + ' (estimado USD ' + fmt(ini) + ' a ' + fmt(fin) + ')';
  }
  raiz.querySelectorAll('input[type=radio]').forEach((i) => i.addEventListener('change', () => { sel[i.name] = i.value; pintar(); }));
  m2.addEventListener('input', pintar);
  $('#armar-reservar').addEventListener('click', (e) => { turnero.preparar('tasacion', e.currentTarget.dataset.nota, e.currentTarget.dataset.pro); irA('#turnero'); });
  pintar(); dibujar();
}
