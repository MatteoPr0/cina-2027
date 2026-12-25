{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const salva = (k, v) => { try { localStorage.setItem('cina27linda:' + k, JSON.stringify(v)); } catch {} };
const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem('cina27linda:' + k)) ?? d; } catch { return d; } };
const FERMO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GI = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'], GIL = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'], ME = { 4: 'mag', 5: 'giu' }, MEL = { 4: 'maggio', 5: 'giugno' };
const CN = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四'];
const corta = d => `${d.getUTCDate()} ${ME[d.getUTCMonth()]}`;
const iso = d => d.toISOString().slice(0, 10);
const periodo = v => v.start.getUTCMonth() === v.end.getUTCMonth() ? `${v.start.getUTCDate()} – ${corta(v.end)}` : `${corta(v.start)} – ${corta(v.end)}`;
const mille = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const euro = n => mille(Math.round(n / 10) * 10) + '\u00A0€';
const it = n => n.toFixed(1).replace('.', ',');
const dueGiu = d => d.getUTCMonth() === 5 && d.getUTCDate() === 2, drago = d => d.getUTCMonth() === 5 && d.getUTCDate() === 9;

const [hid, hq] = location.hash.slice(1).split('?');
const daLink = ROTTE.find(r => r.id === hid);
let R = daLink || ROTTE.find(r => r.id === leggi('route', '')) || ROTTE.find(r => r.top);
let W = FINESTRE.find(w => w.id === (new URLSearchParams(hq || '').get('w') || leggi('win', 'w2'))) || FINESTRE[1];
let stile = [0, 1, 2].includes(leggi('style', 1)) ? leggi('style', 1) : 1, tappa = R.stops[0];

/* ---------- scelta ---------- */
$('#rotoli').innerHTML = ROTTE.map(r => `<button type="button" class="rot" role="radio" data-id="${r.id}" style="--rc:${r.acc}"><span class="asta"></span><span class="tela"><canvas data-s="${r.id}" aria-hidden="true"></canvas><span class="vert" aria-hidden="true">${r.cjk}</span><span class="rot-t"><em>${esc(r.pregio)}</em><b>${esc(r.nome)}</b><small>${r.stops.filter(s => s !== 'tlg').map(s => TAPPE[s].n).join(', ')}</small><span class="kv"></span></span><i class="sig" aria-hidden="true">选</i></span><span class="asta"></span></button>`).join('');
$('#finestre').innerHTML = FINESTRE.map(w => `<button type="button" class="fin" role="radio" data-id="${w.id}"><b></b><span></span></button>`).join('');
$('#stili').innerHTML = STILI.map((s, i) => `<button type="button" role="radio" data-i="${i}">${s.n}</button>`).join('');
$('#kit-l').innerHTML = KIT.map(k => `<div><span class="pen" aria-hidden="true">${k[0]}</span><h3>${esc(k[1])}</h3><p>${esc(k[2])}</p></div>`).join('');

const costo = (r, s, ex) => { const v = VOCI.map(([k]) => Math.round(r.costi[k] * (STILI[s][k] || 1))); const e = ex ? r.extra.reduce((a, x, i) => a + (leggi('ex:' + r.id, []).includes(i) ? x[1] : 0), 0) : 0; return { v, tot: v.reduce((a, b) => a + b, 0) + e }; };

function sceltaUI() {
  const v = viaggio(R, W);
  $$('.rot').forEach(b => { const on = b.dataset.id === R.id, r = ROTTE.find(x => x.id === b.dataset.id), q = viaggio(r, W); b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; b.querySelector('.kv').textContent = `${r.giorni} giorni, ${q.ferie} di ferie`; });
  $$('.fin').forEach(b => { const w = FINESTRE.find(x => x.id === b.dataset.id), q = viaggio(R, w), on = w === W; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; b.querySelector('b').textContent = periodo(q); b.querySelector('span').textContent = `${w.nome}, ${q.ferie} ferie`; });
  $('#fin-nota').textContent = W.nota + (v.slitta ? ` Con questa rotta si parte ${GIL[dow(v.start)]} ${corta(v.start)}, il primo giorno utile per il volo.` : '');
  $('#scelta').textContent = `${R.nome}, ${periodo(v)}`;
}
function confronto() {
  const V = ROTTE.map(r => viaggio(r, W)), on = r => r === R ? ' class="on"' : '';
  $('#giudizio').innerHTML = `<div><h2>${esc(R.nome)}</h2><p class="p">${esc(R.perche)}</p></div><div class="no"><h4>Da mettere in conto</h4><p>${esc(R.contro)}</p></div>`;
  const riga = (t, f) => `<tr><th scope="row">${t}</th>${ROTTE.map((r, i) => `<td${on(r)}>${f(r, V[i])}</td>`).join('')}</tr>`;
  $('#cfr').innerHTML = `<thead><tr><td></td>${ROTTE.map(r => `<th scope="col"><button type="button" data-id="${r.id}" class="${r === R ? 'on' : ''}" style="--rc:${r.acc}">${esc(r.nome)}</button></th>`).join('')}</tr></thead><tbody>` +
    riga('Per chi', r => esc(r.pregio)) + riga('Date', (r, v) => `${periodo(v)}`) + riga('Ferie', (r, v) => `${v.ferie} giorni`) +
    riga('Volo', (r, v) => `${v.vo.cod.split(' / ')[0]} e ${v.vr.cod.split(' / ')[1]}`) +
    riga('Dove si dorme', r => `${r.capitoli.length} basi, ${r.giorni - 3} notti`) +
    riga('Spostamenti', r => { const n = m => r.tratte.filter(t => t[2] === m).length, p = (k, s, q) => k ? `${k} ${k > 1 ? q : s}` : ''; return [p(n('treno'), 'treno', 'treni'), p(n('volo'), 'volo interno', 'voli interni'), n('auto') ? 'auto con autista' : ''].filter(Boolean).join(', '); }) +
    riga('Pioggia', r => { const g = pioggia(r, W); return `${it(g)} giorni su 14<span class="goc" style="--v:${(g / 14 * 100).toFixed(0)}%"></span>`; }) +
    riga('Quota massima', r => `${mille(r.max)} m`) + riga('A testa', r => `circa ${euro(costo(r, 1).tot)}`) + '</tbody>';
  const sc = $('#cfr').parentNode, th = $('#cfr .on'); if (sc.scrollWidth > sc.clientWidth + 4) sc.scrollLeft = th.closest('th').offsetLeft - 110;
}

/* ---------- mappa ---------- */
const svg = $('#carta-svg');
svg.innerHTML = `<g id="mondo"><path class="alone" d="${MAPPA.land}"/><path class="terra" d="${MAPPA.land}"/>${Object.values(MAPPA.riv).map(d => `<path class="fiume" d="${d}"/>`).join('')}<g fill="none" stroke="#A98B50" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".75">${[[60, 470], [92, 496], [70, 540], [100, 440], [215, 500], [238, 540], [205, 462], [388, 300], [420, 330], [360, 320], [470, 330], [560, 150], [590, 200], [535, 230], [420, 540], [540, 540], [560, 600], [640, 560], [690, 590], [430, 600], [330, 580], [280, 600]].map(([x, y]) => `<path d="M${x - 15} ${y + 10}L${x - 3} ${y - 12}L${x + 4} ${y - 2}L${x + 9} ${y - 8}L${x + 20} ${y + 10}M${x - 3} ${y - 12}l-1 12M${x + 9} ${y - 8}l1 9" vector-effect="non-scaling-stroke"/>`).join('')}</g></g><g id="vie"></g><g id="mezzo" style="display:none"><circle r="17" fill="#C8402B" stroke="#FBF1DA" stroke-width="3"/><path id="mezzo-i" fill="#FBF1DA"/></g><g id="nodi"></g>`;
const ICO = { treno: 'M-8 -7Q-8 -10 -4 -10H4Q8 -10 8 -7V4Q8 7 5 7L8 11H5L3 8H-3L-5 11H-8L-5 7Q-8 7 -8 4ZM-5.500 -7V-1.500H5.500V-7Z', volo: 'M0 -12Q2 -12 2 -8V-3L11 3V6L2 3V8L5 10V12L0 11L-5 12V10L-2 8V3L-11 6V3L-2 -3V-8Q-2 -12 0 -12Z', auto: 'M-10 6V0L-7 -1L-5 -7H5L7 -1L10 0V6H7V9H4V6H-4V9H-7V6ZM-4 -5L-5 -1H5L4 -5Z' };
let cam = { k: 1, x: 0, y: 0 }, camA = 0, camV = 0, corsa = 0;
const P = s => { const [x, y] = MAPPA.xy[s]; return [x * cam.k + cam.x, y * cam.k + cam.y]; };
function inquadra(r) {
  const xs = r.stops.map(s => MAPPA.xy[s][0]), ys = r.stops.map(s => MAPPA.xy[s][1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  const k = Math.min(3, 640 / Math.max(w, 1), 530 / Math.max(h, 1)); return { k, x: 470 - k * (Math.max(...xs) + Math.min(...xs)) / 2, y: 385 - k * (Math.max(...ys) + Math.min(...ys)) / 2 };
}
function disegnaMappa() {
  $('#mondo').setAttribute('transform', `translate(${cam.x} ${cam.y}) scale(${cam.k})`);
  $$('#vie path').forEach((p, i) => { const [a, b, m] = R.tratte[i], [x1, y1] = P(a), [x2, y2] = P(b), c = m === 'volo' ? -.2 : .1; p.setAttribute('d', `M${x1} ${y1}Q${(x1 + x2) / 2 - (y2 - y1) * c} ${(y1 + y2) / 2 + (x2 - x1) * c} ${x2} ${y2}`); });
  $$('.nodo').forEach(g => { const [x, y] = P(g.dataset.s); g.setAttribute('transform', `translate(${x} ${y})`); });
}
const LATO = { pek: 1, xiy: 1, ctu: -1, pvg: -1, ckg: -1, fhg: 1, dyg: 1, ljg: 1, tlg: -1, dig: 1, dlu: 1, hsn: -1, hgh: 1, kwl: -1, hkg: -1 };
const GIU = { ckg: 24, ljg: 8, tlg: -4, dig: -8 };
function mappa(muovi) {
  $('#m-tit').textContent = R.stops.length + ' tappe, dal primo all’ultimo volo';
  $('#m-sub').textContent = 'Linea piena per i treni, puntini per i voli, tratteggio per l’auto. Tocca una tappa per aprirla.';
  $('#vie').innerHTML = R.tratte.map(t => `<path class="via ${t[2]}"/>`).join('');
  $('#nodi').innerHTML = R.stops.map(s => { const d = LATO[s]; return `<g class="nodo" data-s="${s}" role="button" tabindex="0" aria-label="${TAPPE[s].n}"><circle r="26" style="fill:transparent;stroke:none"/><circle r="10"/><text x="${d * 20}" y="${(GIU[s] || 0) + 3}" text-anchor="${d > 0 ? 'start' : 'end'}">${TAPPE[s].n}</text><text class="hz" x="${d * 20}" y="${(GIU[s] || 0) + 23}" text-anchor="${d > 0 ? 'start' : 'end'}">${TAPPE[s].h}</text></g>`; }).join('');
  $('#tratte').innerHTML = R.tratte.map(t => `<li class="${t[2]}"><b>${TAPPE[t[0]].n} – ${TAPPE[t[1]].n}</b>${t[2] === 'treno' ? 'Treno' : t[2] === 'volo' ? 'Volo' : 'Auto'}, ${esc(t[3])}<br><span>${esc(t[4])}</span></li>`).join('');
  const a = { ...cam }, b = inquadra(R); cancelAnimationFrame(camA); cancelAnimationFrame(corsa); $('#mezzo').style.display = 'none';
  if (FERMO || !muovi) { cam = b; disegnaMappa(); if (!FERMO) percorri(); return; }
  const t0 = performance.now(), passo = n => { const p = Math.min(1, (n - t0) / 1100), e = 1 - (1 - p) ** 3; cam = { k: a.k + (b.k - a.k) * e, x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e }; disegnaMappa(); if (p < 1) camA = requestAnimationFrame(passo); else percorri(); }; camA = requestAnimationFrame(passo);
}
let mappaVista = false;
function percorri() {
  cancelAnimationFrame(corsa); if (FERMO || !mappaVista) return;
  const ps = $$('#vie path'), L = ps.map(p => p.getTotalLength()), D = L.map(l => 900 + l * 3.2), m = $('#mezzo'); let i = 0, t0 = performance.now(), giri = 0;
  m.style.display = ''; $('#mezzo-i').setAttribute('d', ICO[R.tratte[0][2]]);
  const passo = n => { let p = (n - t0) / D[i]; if (p >= 1) { i++; t0 = n; p = 0; if (i === ps.length) { i = 0; if (++giri === 2) { m.style.display = 'none'; return; } } $('#mezzo-i').setAttribute('d', ICO[R.tratte[i][2]]); }
    const e = p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2, a = ps[i].getPointAtLength(L[i] * e); let rot = 0; if (R.tratte[i][2] === 'volo') { const b = ps[i].getPointAtLength(Math.min(L[i], L[i] * e + 2)), c = ps[i].getPointAtLength(Math.max(0, L[i] * e - 2)); rot = Math.atan2(b.y - c.y, b.x - c.x) * 57.3 + 90; }
    m.setAttribute('transform', `translate(${a.x} ${a.y})`); $('#mezzo-i').setAttribute('transform', `rotate(${rot})`); corsa = requestAnimationFrame(passo); };
  corsa = requestAnimationFrame(passo);
}
new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !mappaVista) { mappaVista = true; percorri(); } else if (!v) { mappaVista = false; cancelAnimationFrame(corsa); } }, { threshold: .25 }).observe(svg);
function scheda(s) {
  tappa = s; const t = TAPPE[s], c = CLIMA[s][W.id], n = notti(R)[s], i = R.stops.indexOf(s);
  $$('.nodo').forEach(g => g.setAttribute('aria-pressed', g.dataset.s === s));
  $('#scheda').innerHTML = `<div class="pen" aria-hidden="true">${t.h}</div><h3>${t.n}</h3><p>${esc(t.d)}</p><dl><dt>Notti</dt><dd>${n || 'di passaggio'}</dd><dt>Quota</dt><dd>${mille(t.q)} m</dd><dt>Clima</dt><dd>${c[0]}° di giorno, ${c[1]}° di notte</dd><dt>A tavola</dt><dd>${esc(t.c)}</dd></dl><div class="pag"><button type="button" data-v="${R.stops[(i - 1 + R.stops.length) % R.stops.length]}">Indietro</button><button type="button" data-v="${R.stops[(i + 1) % R.stops.length]}">Tappa dopo</button></div>`;
}

/* ---------- diario ---------- */
function quota() {
  const N = []; R.capitoli.forEach(c => { for (let i = 0; i < c.n; i++) N.push(c.s); });
  const Wd = 1000, H = 230, b = 176, mx = 3600, X = i => 40 + i * (Wd - 80) / (N.length - 1), Y = q => b - q / mx * 140, y = N.map(s => Y(TAPPE[s].q));
  const alto = Math.max(...N.map(s => TAPPE[s].q)); let d = `M0 ${b + 8}L0 ${y[0]}`; N.forEach((_, i) => { const x = X(i); if (!i) d += `L${x} ${y[0]}`; else { const m = (X(i - 1) + x) / 2; d += `C${m} ${y[i - 1]} ${m} ${y[i]} ${x} ${y[i]}`; } }); d += `L${Wd} ${y[N.length - 1]}L${Wd} ${b + 8}Z`;
  $('#quota-n').textContent = alto > 2500 ? 'Si sale per gradi: tre notti a 2.400 metri prima di dormire a 3.280, e il primo giorno lassù è leggero.' : alto > 1000 ? 'Una sola notte in alto, sulla vetta di Huangshan. Portate una giacca: l’alba è fredda.' : 'Si dorme sempre sotto i 500 metri: nessun problema di quota.';
  let et = ''; for (let i = 0; i < N.length;) { let j = i; while (N[j + 1] === N[i]) j++; const x = (X(i) + X(j)) / 2; et += `<text x="${x}" y="${b + 32}" text-anchor="middle" font-size="17" font-weight="700" fill="#1B2A33">${TAPPE[N[i]].n}</text><text x="${x}" y="${Math.min(...y.slice(i, j + 1)) - 14}" text-anchor="middle" font-size="16" fill="#48565E">${mille(TAPPE[N[i]].q)} m</text>`; for (let k = i; k <= j; k++) et += `<circle cx="${X(k)}" cy="${y[k]}" r="5.500" fill="#FBFAF5" stroke="var(--acc)" stroke-width="3"/>`; i = j + 1; }
  $('#quota-svg').innerHTML = `<div class="scorri"><svg viewBox="0 0 ${Wd} ${H}" style="min-width:640px;width:100%" role="img" aria-label="Quota di ogni notte"><defs><linearGradient id="gq" x2="0" y2="1"><stop stop-color="${R.acc}"/><stop offset="1" stop-color="${R.acc2}"/></linearGradient></defs><path d="${d}" fill="url(#gq)"/><path d="${d}" fill="none" stroke="${R.acc2}" stroke-width="2" transform="translate(0 13)" opacity=".55"/><rect y="${b + 8}" width="${Wd}" height="16" fill="#FBFAF5"/>${et}</svg></div>`;
}
function diario() {
  const v = viaggio(R, W); let g = 0;
  $('#d-tit').textContent = R.nome + ', giorno per giorno'; $('#d-sub').textContent = `Da ${GIL[dow(v.start)]} ${v.start.getUTCDate()} ${MEL[v.start.getUTCMonth()]} a ${GIL[dow(v.end)]} ${v.end.getUTCDate()} ${MEL[v.end.getUTCMonth()]}. ${R.giorni} giorni, ${v.ferie} di ferie, ritmo ${R.ritmo.toLowerCase()}.`;
  quota();
  $('#capitoli').innerHTML = R.capitoli.map(c => { const t = TAPPE[c.s], f = c.foto && FOTO[c.foto];
    return `<article class="cap"><div class="lato"><span class="pen" aria-hidden="true">${t.h.slice(0, 4)}</span>${f ? `<button type="button" class="oblo" data-f="${c.foto}" aria-label="Ingrandisci: ${esc(f.t)}"><img src="${f.src}" alt="${esc(f.t)}" loading="lazy" width="1344" height="756"></button>` : `<div class="oblo">${Vedute.svg(c.s)}</div>`}<h3>${t.n}</h3><p><b>${c.n} ${c.n > 1 ? 'notti' : 'notte'}.</b> ${esc(c.dove)}.</p><p><b>A tavola.</b> ${esc(t.c)}</p></div><ol>${c.g.map(x => { g++; const d = new Date(+v.start + (g - 1) * GG); return `<li class="gg"><span class="num${g > 10 ? ' l' : ''}" aria-hidden="true">${CN[g]}</span><div><time datetime="${iso(d)}">Giorno ${g}, ${GI[dow(d)]} ${corta(d)}</time>${dueGiu(d) ? '<span class="festa">Festa della Repubblica</span>' : drago(d) ? '<span class="festa">Dragon Boat, giorno festivo</span>' : ''}<h4>${esc(x[0])}</h4><p>${esc(x[1])}</p><span class="tag">${esc(x[2])}</span></div></li>`; }).join('')}</ol></article>`; }).join('');
}

/* ---------- date ---------- */
function date() {
  const v = viaggio(R, W); $('#dt-sub').textContent = `Dentro il viaggio: ${v.ferie} giorni di ferie. Festa del Lavoro cinese dal 1° al 5 maggio, Dragon Boat mercoledì 9 giugno.`;
  $('#mesi').innerHTML = [4, 5].map(m => { const n = m === 4 ? 31 : 30, off = dow(new Date(Date.UTC(2027, m, 1))); let c = '<td></td>'.repeat(off);
    for (let d = 1; d <= n; d++) { const t = new Date(Date.UTC(2027, m, d)), k = []; if (t >= v.start && t <= v.end) k.push('in'); if (+t === +v.start) k.push('primo'); if (+t === +v.end) k.push('ult'); if ((m === 4 && d < 6) || drago(t)) k.push('fe'); if (dueGiu(t)) k.push('it'); c += `<td class="${k.join(' ')}"><span>${d}</span></td>`; if ((off + d) % 7 === 0 && d < n) c += '</tr><tr>'; }
    return `<div class="mese"><h3>${MEL[m][0].toUpperCase() + MEL[m].slice(1)} 2027</h3><table><thead><tr>${GI.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody><tr>${c}</tr></tbody></table></div>`; }).join('') + `<p class="leg"><span><i></i>In viaggio</span><span><i class="f"></i>Festa in Cina</span><span><i class="r"></i>2 giugno</span></p>`;
  const goccia = s => `<svg class="${s ? 'si' : ''}" viewBox="0 0 15 19" aria-hidden="true"><path d="M7.500 0Q15 9 15 12a7.500 7 0 0 1-15 0Q0 9 7.500 0Z"/></svg>`, x = t => t / 38 * 100;
  $('#clima').innerHTML = R.stops.map(s => { const [a, b, p] = CLIMA[s][W.id], n = Math.round(p); return `<div class="cl"><b>${TAPPE[s].n}</b><div class="term"><span style="left:calc(${x(b)}% - 20px)">${b}°</span><i style="left:${x(b)}%;width:${x(a - b)}%"></i><span style="left:calc(${x(a)}% + 22px)">${a}°</span></div><div class="pio" role="img" aria-label="${n} giorni di pioggia su 14">${Array.from({ length: 14 }, (_, i) => goccia(i < n)).join('')}<span>${n} su 14</span></div></div>`; }).join('');
}

/* ---------- voli ---------- */
function voli() {
  const v = viaggio(R, W), aereo = '<svg viewBox="-13 -13 26 26" aria-hidden="true"><path transform="rotate(90)" d="' + ICO.volo + '"/></svg>';
  const carta = (tit, da, a, d, cod, ora, l, h) => `<div class="imb"><div><span>${tit}, <b>${GIL[dow(d)]} ${corta(d)}</b></span><div class="rt"><b>${da}</b><span class="ln">${aereo}</span><b>${a}</b></div><span class="o">${ora}</span><br><span>${l} ${cod}</span></div><div class="m"><span><span class="pen" aria-hidden="true">${h}</span><br>diretto</span></div></div>`;
  $('#carte').innerHTML = carta('Andata', 'MXP', v.vo.iata, v.start, v.vo.cod.split(' / ')[0], v.vo.out + ' del giorno dopo', v.vo.linea, '去') + carta('Ritorno', v.vr.iata, 'MXP', v.end, v.vr.cod.split(' / ')[1], v.vr.ret + ' dello stesso giorno', v.vr.linea, '回');
  const q = v.vo.iata === v.vr.iata ? `Direct flights from MXP to ${v.vo.iata} on ${iso(v.start)} returning ${iso(v.end)}` : `Direct flights MXP to ${v.vo.iata} on ${iso(v.start)} and ${v.vr.iata} to MXP on ${iso(v.end)}`;
  $('#cerca').innerHTML = `<p>${esc(R.bigl)} Indicativamente <b>${R.prezzo}</b> a testa.</p><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/travel/flights?hl=it&curr=EUR&q=${encodeURIComponent(q)}">Cerca su Google Flights</a>`;
  $('#tab-voli').innerHTML = `<thead><tr><th>Destinazione</th><th>Volo</th><th>Andata</th><th>Ritorno</th><th>Giorni</th><th>Stima A/R</th></tr></thead><tbody>${VOLI.map(f => `<tr class="${f === v.vo || f === v.vr ? 'on' : ''}"><td data-l=""><b>${f.a}</b></td><td data-l="${f.linea}">${f.cod}</td><td data-l="Andata">${f.out}</td><td data-l="Ritorno">${f.ret}</td><td data-l="Giorni"><span class="sett" role="img" aria-label="${f.g.every(Boolean) ? 'tutti i giorni' : GIL.filter((_, i) => f.g[i]).join(', ')}">${'LMMGVSD'.split('').map((c, i) => `<i class="${f.g[i] ? 'si' : ''}">${c}</i>`).join('')}</span></td><td data-l="Stima A/R">${f.p}</td></tr>`).join('')}</tbody>`;
}

/* ---------- abaco ---------- */
const AS = 7, RY = 20;
$('#abaco').innerHTML = (() => { const x0 = 62, dx = 66; let s = `<svg viewBox="0 0 520 372" aria-hidden="true"><defs><linearGradient id="lg" x2="0" y2="1"><stop stop-color="#8a4f2c"/><stop offset="1" stop-color="#4a2515"/></linearGradient></defs><rect x="6" y="6" width="508" height="360" rx="12" fill="url(#lg)"/><rect x="26" y="26" width="468" height="320" rx="3" fill="#F0D9A0"/>`;
  for (let c = 0; c < AS; c++) { const x = x0 + c * dx; s += `<path d="M${x} 26V346" stroke="#8a6a35" stroke-width="6"/>`; } s += `<rect x="20" y="122" width="480" height="16" fill="#5a2e1a"/>`;
  for (let c = 0; c < AS; c++) { const x = x0 + c * dx; for (let b = 0; b < 7; b++) { const y = b < 2 ? 46 + b * 27 : 206 + (b - 2) * 28; s += `<g class="perla" data-c="${c}" data-b="${b}"><path d="M${x - 27} ${y}Q${x - 25} ${y - 13} ${x - 12} ${y - 13}H${x + 12}Q${x + 25} ${y - 13} ${x + 27} ${y}Q${x + 25} ${y + 13} ${x + 12} ${y + 13}H${x - 12}Q${x - 25} ${y + 13} ${x - 27} ${y}Z" fill="var(--pc,#A62F22)"/><path d="M${x - 15} ${y - 6}h22" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/></g>`; } }
  return s + ['', '', '', '1000', '100', '10', '1'].map((t, i) => t ? `<circle cx="${x0 + i * dx}" cy="130" r="3" fill="#E9B949"/>` : '').join('') + '</svg>'; })();
function abaco(n) { const d = String(Math.round(n)).padStart(AS, '0').split('').map(Number); $$('.perla').forEach(p => { const c = +p.dataset.c, b = +p.dataset.b, v = d[c]; let y = 0; if (b < 2) y = v >= 5 && b === 1 ? 23 : 0; else y = b - 2 < v % 5 ? -50 : 0; if (b === 0) y = 0; p.style.transform = `translateY(${y}px)`; p.style.transitionDelay = `${(AS - c) * 45}ms`; }); }
let totV = 0, totA = 0;
function budget() {
  const { v, tot } = costo(R, stile, true), mx = Math.max(...v), da = totV || tot, t0 = performance.now(); cancelAnimationFrame(totA);
  const passo = n => { const p = FERMO ? 1 : Math.min(1, (n - t0) / 650); totV = da + (tot - da) * (1 - (1 - p) ** 3); $('#tot').textContent = euro(totV); if (p < 1) totA = requestAnimationFrame(passo); }; passo(t0); abaco(Math.round(tot / 10) * 10);
  $('#tot2').textContent = `a testa, circa ${mille(Math.round(tot * CAMBIO / 100) * 100)} yuan. In due ${euro(Math.round(tot / 10) * 20)}.`;
  $$('#stili button').forEach((b, i) => { b.setAttribute('aria-checked', i === stile); b.tabIndex = i === stile ? 0 : -1; });
  $('#voci').innerHTML = VOCI.map(([k, t], i) => `<div><span>${t}</span><b>${euro(v[i])}</b><i style="--v:${(v[i] / mx * 100).toFixed(1)}%"></i></div>`).join('');
}
function extra() { const s = leggi('ex:' + R.id, []); $('#extra').innerHTML = R.extra.map((x, i) => `<label><input type="checkbox" id="ex-${i}" data-i="${i}"${s.includes(i) ? ' checked' : ''}><span>${esc(x[0])}</span><b>+ ${x[1]} €</b></label>`).join(''); }
function lista() { const s = leggi('chk2:' + R.id, []); $('#ls-t').textContent = 'Prenotazioni per ' + R.nome; $('#ls').innerHTML = R.lista.map((x, i) => `<li><label><span class="q">${esc(x[0])}</span><div><b>${esc(x[1])}</b>${esc(x[2])}</div><input type="checkbox" id="ls-${i}" data-i="${i}"${s.includes(i) ? ' checked' : ''} aria-label="Fatto: ${esc(x[1])}"><span class="st" aria-hidden="true">好</span></label></li>`).join(''); conta(); }
function conta() { $('#ls-n').textContent = `${leggi('chk2:' + R.id, []).length} di ${R.lista.length} fatte, salvate su questo dispositivo`; }

/* ---------- regia ---------- */
const scena = Paesaggio.vivo($('#paesaggio'), R.id, FERMO);
function colora() { const s = document.documentElement.style; s.setProperty('--acc', R.acc); s.setProperty('--acc2', R.acc2); }
function date_e_giorni() { sceltaUI(); confronto(); diario(); date(); voli(); scheda(tappa); }
function tutto(muovi) { colora(); mappa(muovi); date_e_giorni(); budget(); extra(); lista(); }
function link() { salva('route', R.id); salva('win', W.id); try { history.replaceState(null, '', `#${R.id}?w=${W.id}`); } catch {} }
function vaiRotta(id) { const r = ROTTE.find(x => x.id === id); if (!r || r === R) return; R = r; tappa = r.stops[0]; scena.vai(r.id); tutto(true); link(); }
function vaiFin(id) { W = FINESTRE.find(w => w.id === id); date_e_giorni(); link(); }
const radio = (sel, item, f) => { const el = $(sel); el.addEventListener('click', e => { const b = e.target.closest(item); if (b) f(b); }); el.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = [...el.querySelectorAll(item)], n = l[(l.indexOf(document.activeElement) + d + l.length) % l.length]; f(n); n.focus(); }); };
radio('#rotoli', '.rot', b => vaiRotta(b.dataset.id)); radio('#finestre', '.fin', b => vaiFin(b.dataset.id)); radio('#stili', 'button', b => { stile = +b.dataset.i; salva('style', stile); budget(); });
$('#cfr').addEventListener('click', e => { const b = e.target.closest('button'); if (b) vaiRotta(b.dataset.id); });
$('#nodi').addEventListener('click', e => { const g = e.target.closest('.nodo'); if (g) scheda(g.dataset.s); });
$('#nodi').addEventListener('keydown', e => { const g = e.target.closest('.nodo'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); scheda(g.dataset.s); } });
$('#scheda').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const avanti = b === b.parentNode.lastElementChild; scheda(b.dataset.v); $('#scheda .pag').children[avanti ? 1 : 0].focus(); } });
$('#ripeti').addEventListener('click', percorri);
const spunta = (sel, k, dopo) => $(sel).addEventListener('change', e => { const i = +e.target.dataset.i, a = leggi(k + R.id, []).filter(x => x !== i); if (e.target.checked) a.push(i); salva(k + R.id, a); dopo(); });
spunta('#extra', 'ex:', budget); spunta('#ls', 'chk2:', conta);
$('#capitoli').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; const f = FOTO[b.dataset.f]; $('#lb-i').src = f.src; $('#lb-i').alt = f.t; $('#lb-c').textContent = `${f.t}. ${f.s}`; $('#lb').showModal(); });
$('#lb').addEventListener('click', e => { if (e.target.id !== 'lb-i') $('#lb').close(); });
$('#condividi').addEventListener('click', async e => { const b = e.currentTarget, u = location.origin + location.pathname + `#${R.id}?w=${W.id}`; let ok = true; try { await navigator.clipboard.writeText(/^http/.test(location.protocol) ? u : location.href); } catch { ok = false; } b.textContent = ok ? 'Link copiato' : 'Copia l’indirizzo dalla barra del browser'; setTimeout(() => { b.textContent = 'Copia il link di questo viaggio'; }, 2600); });
addEventListener('hashchange', () => { const [i, q] = location.hash.slice(1).split('?'); if (!ROTTE.some(r => r.id === i)) return; const w = FINESTRE.find(x => x.id === new URLSearchParams(q || '').get('w')); if (w && w !== W) vaiFin(w.id); vaiRotta(i); });

const voci = $$('.barra nav a'), sez = voci.map(a => $(a.getAttribute('href')));
const spia = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = sez.indexOf(e.target); voci.forEach((a, j) => a.classList.toggle('qui', j === i)); const n = voci[i].parentNode; n.scrollTo({ left: voci[i].offsetLeft - n.offsetLeft - 40, behavior: FERMO ? 'auto' : 'smooth' }); } }), { rootMargin: '-35% 0px -60% 0px' }); sez.forEach(s => spia.observe(s));
const dipingi = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { dipingi.unobserve(e.target); Paesaggio.statico(e.target, e.target.dataset.s); } }), { rootMargin: '300px' }); $$('.tela canvas').forEach(c => dipingi.observe(c));
tutto(false);
}
