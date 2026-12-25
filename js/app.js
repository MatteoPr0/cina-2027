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
const src = (k, g) => `foto/${k}${g ? '' : '-s'}.webp`;
const img = (k, sizes, cl = '', pigra = true) => { const f = FOTO[k], v = f.h > f.w; return `<img class="${cl}" src="${src(k)}" srcset="${src(k)} ${v ? 800 : 900}w, ${src(k, 1)} ${f.w}w" sizes="${sizes}" width="${f.w}" height="${f.h}" alt="${esc(f.t)}"${pigra ? ' loading="lazy"' : ''} decoding="async">`; };
const firma = f => `${f.a ? 'Foto di ' + f.a + ' su ' : 'Foto da '}${f.d}`;
const costo = (r, s, ex) => { const v = VOCI.map(([k]) => Math.round(r.costi[k] * (STILI[s][k] || 1))); const e = ex ? r.extra.reduce((a, x, i) => a + (leggi('ex2:' + r.id, []).includes(i) ? x[1] : 0), 0) : 0; return { v, tot: v.reduce((a, b) => a + b, 0) + e }; };
$('#rotoli').innerHTML = ROTTE.map(r => `<button type="button" class="pan" role="radio" data-id="${r.id}" style="--rc:${r.acc}">${img(r.foto, '(max-width:760px) 100vw, 60vw')}<span class="vert" aria-hidden="true">${r.cjk}</span><span class="pan-t">${costo(r, 1).tot < BASSO ? `<span class="soglia">Sotto ${mille(BASSO)} €</span>` : ''}<em>${esc(r.pregio)}</em><b>${esc(r.nome)}</b><span class="piu"><small>${r.stops.filter(s => s !== 'tlg').map(s => TAPPE[s].n).join(', ')}</small><span class="kv"></span></span></span></button>`).join('');
$('#vedute').innerHTML = ROTTE.map(r => `<button type="button" data-id="${r.id}"><b>${esc(r.nome)}</b><span>${esc(r.luogo)}</span></button>`).join('');
$('#crediti').innerHTML = Object.values(FOTO).map(f => `<a href="${f.u}" target="_blank" rel="noopener">${esc(f.t)}</a>${f.a ? ', ' + esc(f.a) : ''} (${f.d})`).join('; ') + '. Licenze Pexels e Unsplash.';
$('#finestre').innerHTML = FINESTRE.map(w => `<button type="button" class="fin" role="radio" data-id="${w.id}"><b></b><span></span></button>`).join('');
$('#stili').innerHTML = STILI.map((s, i) => `<button type="button" role="radio" data-i="${i}">${s.n}</button>`).join('');
$('#gruppi').innerHTML = `<thead><tr><th>Chi</th><th>Viaggio</th><th>Prezzo esposto</th><th>Tutto compreso, stima</th><th>La nostra più simile</th></tr></thead><tbody>${GRUPPI.map(g => { const r = ROTTE.find(x => x.id === g.r); return `<tr><td data-l=""><b>${g.chi}</b></td><td data-l="Viaggio"><a href="${g.u}" target="_blank" rel="noopener">${esc(g.n)}</a><br>${esc(g.d)}</td><td data-l="Prezzo esposto">${esc(g.p)}</td><td data-l="Tutto compreso, stima"><b>${mille(g.t)} €</b></td><td data-l="La nostra più simile"><button type="button" data-id="${r.id}">${esc(r.nome)}</button><br>${euro(costo(r, 1).tot)}</td></tr>`; }).join('')}</tbody>`;
$('#kit-l').innerHTML = KIT.map(k => `<div><span class="pen" aria-hidden="true">${k[0]}</span><h3>${esc(k[1])}</h3><p>${esc(k[2])}</p></div>`).join('');


function sceltaUI() {
  const v = viaggio(R, W);
  $$('.pan').forEach(b => { const on = b.dataset.id === R.id, r = ROTTE.find(x => x.id === b.dataset.id), q = viaggio(r, W); b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; b.querySelector('.kv').textContent = `${r.giorni} giorni, ${q.ferie} di ferie, circa ${euro(costo(r, 1).tot)}`; });
  $$('#vedute button').forEach(b => { const on = b.dataset.id === R.id; b.setAttribute('aria-pressed', on); if (on) b.parentNode.scrollTo({ left: b.offsetLeft - 18, behavior: FERMO ? 'auto' : 'smooth' }); });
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
    riga('Dove si dorme', r => `${r.basi} hotel, ${r.giorni - 3} notti`) +
    riga('Spostamenti', r => { const n = m => r.tratte.filter(t => t[2] === m).length, p = (k, s, q) => k ? `${k} ${k > 1 ? q : s}` : ''; return [p(n('treno'), 'treno', 'treni'), p(n('volo'), 'volo interno', 'voli interni'), n('auto') ? 'auto con autista' : ''].filter(Boolean).join(', '); }) +
    riga('Pioggia', r => { const g = pioggia(r, W); return `${it(g)} giorni su 14<span class="goc" style="--v:${(g / 14 * 100).toFixed(0)}%"></span>`; }) +
    riga('Quota massima', r => `${mille(r.max)} m`) + riga('A testa', r => `<b class="eur">${euro(costo(r, 1).tot)}</b>${costo(r, 1).tot < BASSO ? `<span class="soglia">Sotto ${mille(BASSO)} €</span>` : ''}`) + riga('Versione Essenziale', r => euro(costo(r, 0).tot)) + '</tbody>';
  const sc = $('#cfr').parentNode, th = $('#cfr .on'); if (sc.scrollWidth > sc.clientWidth + 4) sc.scrollLeft = th.closest('th').offsetLeft - 110;
}

/* ---------- 3D: se il dispositivo non ce la fa restano le immagini ---------- */
const GL = (() => { if (/[?&]gl=0/.test(location.search)) return false; if (/[?&]gl=1/.test(location.search)) return true; try { const g = document.createElement('canvas').getContext('webgl2'); if (!g) return false; const e = g.getExtension('WEBGL_debug_renderer_info'), n = e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; g.getExtension('WEBGL_lose_context')?.loseContext(); return !/swiftshader|llvmpipe|software|basic render/i.test(n); } catch { return false; } })();
const prova = f => { if (!GL) return null; try { return f(); } catch (e) { console.warn('3D non disponibile:', e.message); return null; } };

/* ---------- mappa ---------- */
const ICO = { volo: 'M0 -12Q2 -12 2 -8V-3L11 3V6L2 3V8L5 10V12L0 11L-5 12V10L-2 8V3L-11 6V3L-2 -3V-8Q-2 -12 0 -12Z' };
let atl = null;
function apriAtlante() {
  atl = prova(() => Atlante.crea($('#rilievo'), { fermo: FERMO, margine: () => innerWidth > 1020 ? 400 : 0, scelta: s => { scheda(s); atl.vicino(s); $('#ripeti').textContent = 'Sorvola la rotta'; }, arrivo: s => scheda(s), fine: () => $('#ripeti').textContent = 'Sorvola la rotta' }));
  if (!atl) { $('#atlante').classList.add('piatto'); return; }
  atl.rotta(R, false); atl.accendi(tappa); atl.base.then(() => $('#rilievo').classList.add('ok'), () => $('#atlante').classList.add('piatto'));
}
function mappa(muovi) {
  $('#m-tit').textContent = R.stops.length + ' tappe, dal primo all’ultimo volo';
  $('#m-sub').textContent = GL ? 'Trascina per girare il rilievo, tocca una tappa per scendere a vederla.' : 'Scorri le tappe dalla scheda.';
  $('#tratte').innerHTML = R.tratte.map(t => `<li class="${t[2]}"><b>${TAPPE[t[0]].n} – ${TAPPE[t[1]].n}</b>${t[2] === 'treno' ? 'Treno' : t[2] === 'volo' ? 'Volo' : 'Auto'}, ${esc(t[3])}<br><span>${esc(t[4])}</span></li>`).join('');
  $('#ripeti').textContent = 'Sorvola la rotta'; atl?.rotta(R, muovi);
  for (const k of 'dm') $('#atlante').style.setProperty('--m' + k, `url("${new URL(`terre/mappa-${R.id}-${k}.webp`, document.baseURI)}")`);
}
function scheda(s) {
  tappa = s; const t = TAPPE[s], c = CLIMA[s][W.id], n = notti(R)[s], i = R.stops.indexOf(s);
  atl?.accendi(s);
  $('#scheda').innerHTML = `<div class="sch-f">${img(t.f[0], '400px')}<span class="pen" aria-hidden="true">${t.h}</span></div><h3>${t.n}</h3><p>${esc(t.d)}</p><dl><dt>Notti</dt><dd>${n || 'di passaggio'}</dd><dt>Quota</dt><dd>${t.qt || mille(t.q) + ' m'}</dd><dt>Clima</dt><dd>${c[0]}° di giorno, ${c[1]}° di notte</dd><dt>A tavola</dt><dd>${esc(t.c)}</dd></dl><div class="pag"><button type="button" data-v="${R.stops[(i - 1 + R.stops.length) % R.stops.length]}">Indietro</button><button type="button" data-v="${R.stops[(i + 1) % R.stops.length]}">Tappa dopo</button></div>`;
}

/* ---------- diario ---------- */
function quota() {
  const N = []; R.capitoli.forEach(c => { for (let i = 0; i < c.n; i++) N.push({ s: c.s, q: c.q?.[i] ?? TAPPE[c.s].q, n: c.q ? null : TAPPE[c.s].n }); });
  const Wd = 1000, H = 230, b = 176, mx = 3600, X = i => 40 + i * (Wd - 80) / (N.length - 1), Y = q => b - q / mx * 140, y = N.map(o => Y(o.q));
  let d = `M0 ${b + 8}L0 ${y[0]}`; N.forEach((_, i) => { const x = X(i); if (!i) d += `L${x} ${y[0]}`; else { const m = (X(i - 1) + x) / 2; d += `C${m} ${y[i - 1]} ${m} ${y[i]} ${x} ${y[i]}`; } }); d += `L${Wd} ${y[N.length - 1]}L${Wd} ${b + 8}Z`;
  $('#quota-n').textContent = R.alto;
  let et = ''; for (let i = 0; i < N.length;) { let j = i; while (N[j + 1]?.s === N[i].s) j++; const x = (X(i) + X(j)) / 2; et += `<text x="${x}" y="${b + 32}" text-anchor="middle" font-size="17" font-weight="700" fill="#1B2A33">${TAPPE[N[i].s].n}</text>`; for (let a = i; a <= j;) { let z = a; while (z < j && N[z + 1].q === N[a].q) z++; et += `<text x="${(X(a) + X(z)) / 2}" y="${y[a] - 14}" text-anchor="middle" font-size="16" fill="#48565E">${mille(N[a].q)} m</text>`; a = z + 1; } for (let k = i; k <= j; k++) et += `<circle cx="${X(k)}" cy="${y[k]}" r="5.500" fill="#F6F2EA" stroke="var(--acc)" stroke-width="3"/>`; i = j + 1; }
  $('#quota-svg').innerHTML = `<div class="scorri"><svg viewBox="0 0 ${Wd} ${H}" style="min-width:640px;width:100%" role="img" aria-label="Quota di ogni notte"><defs><linearGradient id="gq" x2="0" y2="1"><stop stop-color="${R.acc}"/><stop offset="1" stop-color="${R.acc2}"/></linearGradient></defs><path d="${d}" fill="url(#gq)"/><path d="${d}" fill="none" stroke="${R.acc2}" stroke-width="2" transform="translate(0 13)" opacity=".55"/><rect y="${b + 8}" width="${Wd}" height="16" fill="#F6F2EA"/>${et}</svg></div>`;
}
function diario() {
  const v = viaggio(R, W); let g = 0;
  $('#d-tit').textContent = R.nome + ', giorno per giorno'; $('#d-sub').textContent = `Da ${GIL[dow(v.start)]} ${v.start.getUTCDate()} ${MEL[v.start.getUTCMonth()]} a ${GIL[dow(v.end)]} ${v.end.getUTCDate()} ${MEL[v.end.getUTCMonth()]}. ${R.giorni} giorni, ${v.ferie} di ferie, ritmo ${R.ritmo.toLowerCase()}.`;
  quota();
  $('#capitoli').innerHTML = R.capitoli.map(c => { const T = TAPPE[c.s], t = { ...T, n: c.tit || T.n, h: c.cjk || T.h, d: c.d || T.d, c: c.c || T.c }, f = c.f || T.f; let da = g + 1;
    return `<article class="cap"><header>${img(f[0], '100vw')}<div class="cap-t"><span class="pen" aria-hidden="true">${t.h}</span><h3>${t.n}</h3><p>${c.n} ${c.n > 1 ? 'notti' : 'notte'}, ${c.g.length > 1 ? `giorni ${da}–${da + c.g.length - 1}` : 'giorno ' + da}</p></div><button type="button" class="lente" data-f="${f.join()}" data-i="0">${esc(FOTO[f[0]].t)}</button></header><div class="cap-c"><div class="lato"><p>${esc(t.d)}</p><p><b>Si dorme.</b> ${esc(c.dove)}.</p><p><b>A tavola.</b> ${esc(t.c)}</p><div class="scatti">${f.slice(1).map((k, i) => `<button type="button" data-f="${f.join()}" data-i="${i + 1}" aria-label="Ingrandisci: ${esc(FOTO[k].t)}" class="${FOTO[k].h > FOTO[k].w ? 'v' : ''}">${img(k, '(max-width:760px) 90vw, 440px')}</button>`).join('')}</div></div><ol>${c.g.map(x => { g++; const d = new Date(+v.start + (g - 1) * GG); return `<li class="gg"><span class="num${g > 10 ? ' l' : ''}" aria-hidden="true">${CN[g]}</span><div><time datetime="${iso(d)}">Giorno ${g}, ${GI[dow(d)]} ${corta(d)}</time>${dueGiu(d) ? '<span class="festa">Festa della Repubblica</span>' : drago(d) ? '<span class="festa">Dragon Boat, giorno festivo</span>' : ''}<h4>${esc(x[0])}</h4><p>${esc(x[1])}</p><span class="tag">${esc(x[2])}</span></div></li>`; }).join('')}</ol></div></article>`; }).join('');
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

/* ---------- budget ---------- */
let aba = null;
let totV = 0, totA = 0;
function budget() {
  const { v, tot } = costo(R, stile, true), mx = Math.max(...v), da = totV || tot, t0 = performance.now(); cancelAnimationFrame(totA);
  const passo = n => { const p = FERMO ? 1 : Math.min(1, (n - t0) / 650); totV = da + (tot - da) * (1 - (1 - p) ** 3); $('#tot').textContent = euro(totV); if (p < 1) totA = requestAnimationFrame(passo); }; passo(t0); aba?.numero(Math.round(tot / 10) * 10);
  $('#tot2').textContent = `a testa, circa ${mille(Math.round(tot * CAMBIO / 100) * 100)} yuan. In due ${euro(Math.round(tot / 10) * 20)}.`;
  const m = TETTO - tot; $('#tetto').innerHTML = `<i style="--v:${Math.min(100, tot / TETTO * 100).toFixed(1)}%"></i><span>${m >= 0 ? `${euro(m)} sotto il tetto di ${mille(TETTO)} €` : `${euro(-m)} oltre il tetto di ${mille(TETTO)} €`}</span>`; $('#tetto').classList.toggle('oltre', m < 0);
  $('#dettaglio').innerHTML = VOCI.map(([k, t]) => `<h4>${t}</h4><ul>${R.conto[k].map(x => k === 'hotel' ? `<li><span>${esc(x[0])}, ${x[1]} ${x[1] > 1 ? 'notti' : 'notte'} a ${x[2]} € la doppia</span><b>${Math.round(x[1] * x[2] / 2)} €</b></li>` : `<li><span>${esc(x[0])}</span><b>${x[1]} €</b></li>`).join('')}</ul>`).join('');
  $$('#stili button').forEach((b, i) => { b.setAttribute('aria-checked', i === stile); b.tabIndex = i === stile ? 0 : -1; });
  $('#voci').innerHTML = VOCI.map(([k, t], i) => `<div><span>${t}</span><b>${mille(v[i])}\u00A0€</b><i style="--v:${(v[i] / mx * 100).toFixed(1)}%"></i></div>`).join('');
}
function extra() { const s = leggi('ex2:' + R.id, []); $('#extra').innerHTML = R.extra.map((x, i) => `<label><input type="checkbox" id="ex-${i}" data-i="${i}"${s.includes(i) ? ' checked' : ''}><span>${esc(x[0])}</span><b>+ ${x[1]} €</b></label>`).join(''); }
function lista() { const s = leggi('chk3:' + R.id, []); $('#ls-t').textContent = 'Prenotazioni per ' + R.nome; $('#ls').innerHTML = R.lista.map((x, i) => `<li><label><span class="q">${esc(x[0])}</span><div><b>${esc(x[1])}</b>${esc(x[2])}</div><input type="checkbox" id="ls-${i}" data-i="${i}"${s.includes(i) ? ' checked' : ''} aria-label="Fatto: ${esc(x[1])}"><span class="st" aria-hidden="true">好</span></label></li>`).join(''); conta(); }
function conta() { $('#ls-n').textContent = `${leggi('chk3:' + R.id, []).length} di ${R.lista.length} fatte, salvate su questo dispositivo`; }

/* ---------- regia ---------- */
let scena = null;
const quadro = id => { const r = ROTTE.find(x => x.id === id); $('#quadro').style.backgroundImage = `url(terre/${id}-p.webp)`; $('#paesaggio').setAttribute('aria-label', 'Paesaggio 3D: ' + r.luogo); };
function colora() { const s = document.documentElement.style; s.setProperty('--acc', R.acc); s.setProperty('--acc2', R.acc2); }
function date_e_giorni() { sceltaUI(); confronto(); diario(); date(); voli(); scheda(tappa); }
function tutto(muovi) { colora(); mappa(muovi); date_e_giorni(); budget(); extra(); lista(); }
function link() { salva('route', R.id); salva('win', W.id); try { history.replaceState(null, '', `#${R.id}?w=${W.id}`); } catch {} }
function vaiRotta(id) { const r = ROTTE.find(x => x.id === id); if (!r || r === R) return; R = r; tappa = r.stops[0]; quadro(r.id); scena?.vai(r.id).catch(() => {}); tutto(true); link(); }
function vaiFin(id) { W = FINESTRE.find(w => w.id === id); date_e_giorni(); link(); }
const radio = (sel, item, f) => { const el = $(sel); el.addEventListener('click', e => { const b = e.target.closest(item); if (b) f(b); }); el.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = [...el.querySelectorAll(item)], n = l[(l.indexOf(document.activeElement) + d + l.length) % l.length]; f(n); n.focus(); }); };
radio('#rotoli', '.pan', b => vaiRotta(b.dataset.id)); radio('#finestre', '.fin', b => vaiFin(b.dataset.id)); radio('#stili', 'button', b => { stile = +b.dataset.i; salva('style', stile); budget(); });
$('#cfr').addEventListener('click', e => { const b = e.target.closest('button'); if (b) vaiRotta(b.dataset.id); });
$('#gruppi').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { vaiRotta(b.dataset.id); $('#percorsi').scrollIntoView(); } });
$('#vedute').addEventListener('click', e => { const b = e.target.closest('button'); if (b) vaiRotta(b.dataset.id); });
$('#scheda').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const avanti = b === b.parentNode.lastElementChild; scheda(b.dataset.v); atl?.vicino(b.dataset.v); $('#ripeti').textContent = 'Sorvola la rotta'; $('#scheda .pag').children[avanti ? 1 : 0].focus(); } });
if (FERMO) $('#ripeti').hidden = true;
$('#ripeti').addEventListener('click', () => { if (!atl) return; if (atl.inViaggio) { atl.insieme(); $('#ripeti').textContent = 'Sorvola la rotta'; } else { atl.parti(true); $('#ripeti').textContent = 'Ferma il volo'; } });
$('#tutta').addEventListener('click', () => { atl?.insieme(); $('#ripeti').textContent = 'Sorvola la rotta'; });
const spunta = (sel, k, dopo) => $(sel).addEventListener('change', e => { const i = +e.target.dataset.i, a = leggi(k + R.id, []).filter(x => x !== i); if (e.target.checked) a.push(i); salva(k + R.id, a); dopo(); });
spunta('#extra', 'ex2:', budget); spunta('#ls', 'chk3:', conta);
let gal = [], gi = 0; const mostra = i => { gi = (i + gal.length) % gal.length; const f = FOTO[gal[gi]]; $('#lb-i').src = src(gal[gi], 1); $('#lb-i').alt = f.t; $('#lb-c').innerHTML = `${esc(f.t)}. <a href="${f.u}" target="_blank" rel="noopener">${esc(firma(f))}</a>`; };
$('#capitoli').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; gal = b.dataset.f.split(','); mostra(+b.dataset.i); $('#lb').showModal(); });
$('#lb').addEventListener('click', e => { if (e.target.id === 'lb-n') mostra(gi + 1); else if (e.target.id === 'lb-p') mostra(gi - 1); else if (e.target.id !== 'lb-i' && !e.target.closest('a')) $('#lb').close(); });
$('#lb').addEventListener('keydown', e => { if (e.key === 'ArrowRight') mostra(gi + 1); if (e.key === 'ArrowLeft') mostra(gi - 1); });
$('#condividi').addEventListener('click', async e => { const b = e.currentTarget, u = location.origin + location.pathname + `#${R.id}?w=${W.id}`; let ok = true; try { await navigator.clipboard.writeText(/^http/.test(location.protocol) ? u : location.href); } catch { ok = false; } b.textContent = ok ? 'Link copiato' : 'Copia l’indirizzo dalla barra del browser'; setTimeout(() => { b.textContent = 'Copia il link di questo viaggio'; }, 2600); });
addEventListener('hashchange', () => { const [i, q] = location.hash.slice(1).split('?'); if (!ROTTE.some(r => r.id === i)) return; const w = FINESTRE.find(x => x.id === new URLSearchParams(q || '').get('w')); if (w && w !== W) vaiFin(w.id); vaiRotta(i); });

const voci = $$('.barra nav a'), sez = voci.map(a => $(a.getAttribute('href')));
const spia = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = sez.indexOf(e.target); voci.forEach((a, j) => a.classList.toggle('qui', j === i)); const n = voci[i].parentNode; n.scrollTo({ left: voci[i].offsetLeft - n.offsetLeft - 40, behavior: FERMO ? 'auto' : 'smooth' }); } }), { rootMargin: '-35% 0px -60% 0px' }); sez.forEach(s => spia.observe(s));
tutto(false); quadro(R.id);
/* il 3D parte dopo la prima schermata; mappa e abaco solo quando ci si avvicina */
const quando = (sel, f) => { const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { o.disconnect(); f(); } }, { rootMargin: '700px' }); o.observe($(sel)); };
addEventListener('load', () => setTimeout(() => {
  scena = prova(() => Terra.crea($('#paesaggio'), { fermo: FERMO })); scena?.vai(R.id).catch(() => { scena = null; $('#paesaggio').classList.remove('ok'); quadro(R.id); });
  quando('#mappa', apriAtlante); quando('#budget', () => { aba = prova(() => Abaco.crea($('#abaco'), { fermo: FERMO })); if (aba) budget(); else $('.abaco').classList.add('piatto'); });
}, 60));
}
