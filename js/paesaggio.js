/* Paesaggio dipinto su canvas: quattro scene shanshui che si trasformano l'una nell'altra. */
const Paesaggio = (() => {
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const sm = t => t * t * (3 - 2 * t);
  const noise = (x, s) => { const i = Math.floor(x), f = sm(x - i); return hash(i + s * 57) * (1 - f) + hash(i + 1 + s * 57) * f; };
  const fbm = (x, s, o = 4) => { let v = 0, a = .5; for (let i = 0; i < o; i++) { v += a * noise(x, s + i); x *= 2.07; a *= .5; } return v / .94; };
  const ridge = (x, s, o = 5) => { let v = 0, a = .55; for (let i = 0; i < o; i++) { const n = 1 - Math.abs(2 * noise(x, s + i) - 1); v += a * n * n; x *= 2.1; a *= .46; } return v; };
  const step = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return sm(t); };
  const L = 5;

  const SCENE = {
    classica: {
      sky: ['#E9B872', '#F6DFA9'], sun: [.63, .25, '#C8402B'], mist: '#F8E8C2',
      top: ['#A9BFA0', '#6FA891', '#3F8F7A', '#1F6E78', '#174A5E'], bot: ['#E9D3A0', '#D9BE86', '#C39A5C', '#8C7A4C', '#22525A'],
      h: (l, X, u) => { const b = [.60, .64, .71, .80, .92][l], a = [.24, .30, .27, .17, .1][l]; return b + [.07, .09, .06, 0, 0][l] - a * ridge(X * [2.3, 2.1, 1.5, 1.2, 1.3][l] + l * 7.3, 11 + l) * (.55 + .75 * step(.1, .8, u)); }
    },
    avatar: {
      sky: ['#A9D0BE', '#EAF0D2'], sun: [.60, .20, '#E9B949'], mist: '#F1F5DF',
      top: ['#A9CDBB', '#6CAE96', '#358472', '#1E6358', '#12403F'], bot: ['#DCE8CC', '#CFE0C0', '#B79E68', '#7C8558', '#1B4C46'],
      h: (l, X, u) => {
        if (l === 4) return .93 - .12 * ridge(X * 1.5, 41) * (.5 + .6 * Math.abs(u - .45));
        const w = [.13, .17, .23, .30][l], g = [.72, .78, .86, .95][l], H = [.44, .54, .56, .46][l]; let y = g - .04 * fbm(X * 5, 80 + l);
        for (let c = Math.floor(X / w) - 1; c <= Math.floor(X / w) + 1; c++) {
          const r = hash(c * 3.1 + l * 19), cx = (c + .5 + (hash(c + l * 31) - .5) * .5) * w, hw = w * (.24 + .17 * r), d = Math.abs(X - cx);
          if (hash(c * 7.7 + l * 5) < [.05, .1, .3, .45][l]) continue;
          const side = 1 - step(hw * .72, hw * 1.08, d + (noise(X * 60, l) - .5) * .012);
          const k = H * (.35 + .65 * hash(c * 5.3 + l * 11)) * (.5 + .6 * step(.15, .75, u));
          y = Math.min(y, g - side * (k - .025 * noise(X * 30, l + 3) - .035 * (d / hw) ** 2));
        }
        return y;
      }
    },
    yunnan: {
      sky: ['#7DB4D2', '#F7DDB4'], sun: [.36, .30, '#E8743B'], mist: '#FBEBCF', snow: 1,
      top: ['#5E8FB4', '#2F76A3', '#1B5D86', '#2C7A6B', '#173F54'], bot: ['#C9D6D2', '#E4CFA0', '#C9A364', '#A98B50', '#214F55'],
      h: (l, X, u, A) => {
        if (l === 0) { let p = 0; for (const [c, w, h] of [[.70, .62, .52], [.52, .40, .33], [.93, .50, .38], [.22, .45, .20]]) p = Math.max(p, h * Math.pow(Math.max(0, 1 - Math.abs(X - c * A) / (w * .95)), 1.12)); return .74 - p - .085 * ridge(X * 5.5, 5) * Math.min(1, p * 5) + .03; }
        const b = [0, .70, .76, .84, .94][l], a = [0, .15, .15, .13, .08][l]; return b - a * ridge(X * [0, 1.7, 1.4, 1.2, 1.4][l] + l * 3.1, 61 + l, 4);
      }
    },
    acque: {
      sky: ['#C6D3D0', '#F3EFDC'], sun: [.40, .24, '#D2603F'], mist: '#F2F1E4', water: 1,
      top: ['#B9C6C3', '#8CA3A2', '#5B7A7C', '#38565C', '#1F333C'], bot: ['#E3E6DA', '#D3DAD0', '#A9B8B0', '#7F958F', '#2A4249'],
      h: (l, X, u) => {
        if (l === 4) return 1.0 - .16 * step(.30, .0, u) * (.6 + .6 * fbm(X * 4, 91)) - .11 * step(.8, 1, u) * (.7 + .5 * fbm(X * 4, 95));
        const w = [.17, .22, .29, .40][l], g = [.74, .77, .80, .825][l], H = [.34, .46, .50, .38][l]; let y = g;
        for (let c = Math.floor(X / w) - 2; c <= Math.floor(X / w) + 2; c++) {
          const q = hash(c * 9.7 + l * 3); if (l > 1 && q < (l === 3 ? .55 : .25)) continue;
          const cx = (c + .5 + (hash(c + l * 23) - .5) * .6) * w, hw = w * (.40 + .25 * hash(c * 2.3 + l)), d = Math.abs(X - cx) / hw;
          const k = H * (.4 + .6 * hash(c * 6.1 + l * 13)) * (.55 + .6 * Math.abs(u - .38)) * (.58 + .42 * step(.16, .40, u));
          if (d < 1.3) y = Math.min(y, g - k * Math.exp(-Math.pow(d, 2.6) * 2.1) - .012 * noise(X * 40, l) * (1 - d / 1.3));
        }
        return y;
      }
    }
  };

  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const css = (c, a = 1) => `rgba(${c.map(v => Math.round(v)).join(',')},${a})`;

  function quadro(nome, W, H) {
    const s = SCENE[nome], n = Math.max(80, Math.round(W / 3)), A = W / H, ys = [];
    for (let l = 0; l < L; l++) { const a = new Float32Array(n + 1); for (let i = 0; i <= n; i++) a[i] = s.h(l, i / n * A, i / n, A) * H; ys.push(a); }
    return { n, ys, sky: s.sky.map(rgb), sun: [s.sun[0], s.sun[1]], sunc: rgb(s.sun[2]), mist: rgb(s.mist), top: s.top.map(rgb), bot: s.bot.map(rgb),
      k: { classica: +(nome === 'classica'), snow: +!!s.snow, water: +!!s.water, pil: +(nome === 'avatar') } };
  }
  function fondi(a, b, t) {
    const c = (x, y) => x.map((v, i) => mix(v, y[i], t));
    return { n: a.n, ys: a.ys.map((y, l) => y.map((v, i) => v + (b.ys[l][i] - v) * t)), sky: c(a.sky, b.sky), sun: mix(a.sun, b.sun, t), sunc: mix(a.sunc, b.sunc, t), mist: mix(a.mist, b.mist, t), top: c(a.top, b.top), bot: c(a.bot, b.bot),
      k: Object.fromEntries(Object.keys(a.k).map(k => [k, a.k[k] + (b.k[k] - a.k[k]) * t])) };
  }

  function strato(g, q, l, W, H, fine) {
    const y = q.ys[l], n = q.n, dx = W / n; let lo = H;
    for (let i = 0; i <= n; i++) lo = Math.min(lo, y[i]);
    const via = off => { g.beginPath(); g.moveTo(0, H + 4); for (let i = 0; i <= n; i++) g.lineTo(i * dx, y[i] + (off || 0)); g.lineTo(W, H + 4); g.closePath(); };
    const G = g.createLinearGradient(0, lo, 0, Math.min(H, lo + H * .42));
    G.addColorStop(0, css(q.top[l])); G.addColorStop(.55, css(mix(q.top[l], q.bot[l], .55))); G.addColorStop(1, css(q.bot[l]));
    via(); g.fillStyle = G; g.fill();
    g.save(); g.clip();
    /* velature che seguono il profilo, come nei paesaggi blu e verdi */
    const ink = mix(q.top[l], [14, 28, 40], .55), oro = mix(q.bot[l], [240, 205, 120], .6);
    const bande = fine ? 7 : 4;
    for (let b = 1; b <= bande; b++) {
      g.beginPath();
      for (let i = 0; i <= n; i++) { const o = H * (.011 * b + .0035 * b * b) * (.7 + .6 * noise(i * dx / H * 9, b + l * 9)); const yy = y[i] + o; i ? g.lineTo(i * dx, yy) : g.moveTo(0, yy); }
      g.lineWidth = Math.max(1, H * .011 * (1 - b / (bande + 3))); g.strokeStyle = b % 3 === 2 ? css(oro, .20) : css(ink, .17 * (1 - b / (bande + 2))); g.stroke();
    }
    if (fine) { /* tratti cun */
      g.strokeStyle = css(ink, .22); g.lineWidth = 1; g.beginPath();
      const m = Math.round(W / 5);
      for (let j = 0; j < m; j++) { const u = hash(j + l * 777), i = Math.min(n - 1, Math.floor(u * n)), h = H * (.012 + .05 * hash(j * 3 + l)), y0 = y[i] + H * .13 * hash(j * 7 + l) ** 2 + 3, sl = (y[Math.min(n, i + 3)] - y[Math.max(0, i - 3)]) * .8; g.moveTo(i * dx, y0); g.quadraticCurveTo(i * dx + sl * .2, y0 + h * .5, i * dx + Math.sign(sl || 1) * h * .28, y0 + h); }
      g.stroke();
    }
    if (l === 0 && q.k.snow > .02) {
      g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0);
      for (let i = n; i >= 0; i--) { const alt = Math.max(0, H * .52 - y[i]); g.lineTo(i * dx, y[i] + alt * (.42 + .5 * noise(i * dx / H * 34, 3)) - 1); }
      g.closePath(); g.fillStyle = `rgba(252,250,244,${.94 * q.k.snow})`; g.fill();
      g.strokeStyle = `rgba(94,143,180,${.5 * q.k.snow})`; g.lineWidth = 1.4; g.beginPath();
      for (let j = 0; j < 90; j++) { const i = Math.floor(hash(j * 1.7) * n); const alt = H * .47 - y[i]; if (alt < 8) continue; const x = i * dx, s = y[Math.min(n, i + 4)] > y[i] ? 1 : -1; g.moveTo(x, y[i] + 5); g.lineTo(x + s * alt * .13, y[i] + alt * .45); }
      g.stroke();
    }
    g.restore();
    g.beginPath(); for (let i = 0; i <= n; i++) i && !(q.k.pil > .5 && l < 3 && y[i] > H * [.66, .72, .80][l]) ? g.lineTo(i * dx, y[i]) : g.moveTo(i * dx, y[i]);
    g.strokeStyle = css(ink, l ? .55 : .3); g.lineWidth = fine ? 1.3 : 1; g.stroke();
    /* pini sul crinale */
    if (l > 1 && !(q.k.water > .5 && l === 4)) {
      g.fillStyle = css(mix(ink, [10, 40, 38], .4), .85);
      const m = Math.round(W / H * (fine ? 34 : 18));
      for (let j = 0; j < m; j++) {
        const i = Math.floor(hash(j * 5.1 + l * 91) * (n - 4)) + 2; if (Math.abs(y[i + 2] - y[i - 2]) > dx * 5) continue;
        if (q.k.water > .5 && y[i] > H * .775) continue;
        const r = H * (.006 + .008 * hash(j + l)) * (l === 4 ? 1.5 : 1), x = i * dx, yy = y[i];
        g.fillRect(x - r * .12, yy - r * 1.6, r * .26, r * 1.9);
        for (let t = 0; t < 3; t++) { g.beginPath(); g.ellipse(x + (hash(j * 9 + t) - .5) * r, yy - r * (1 + t * .62), r * (1.15 - t * .27), r * .33, 0, 0, 7); g.fill(); }
      }
    }
    if (l === 2 && q.k.classica > .02) muro(g, q, y, W, H, dx, n);
  }
  function muro(g, q, y, W, H, dx, n) {
    g.save(); g.globalAlpha = q.k.classica;
    const h = H * .026, a = Math.floor(n * .30), z = n, sm2 = i => { let s = 0, c = 0; for (let k = -5; k <= 5; k++) { const v = y[Math.max(0, Math.min(n, i + k))]; s += v; c++; } return s / c; };
    g.beginPath(); for (let i = a; i <= z; i++) g.lineTo(i * dx, sm2(i) - h * .55); for (let i = z; i >= a; i--) g.lineTo(i * dx, sm2(i) + h * .6); g.closePath(); g.fillStyle = '#D9B277'; g.fill(); g.strokeStyle = '#5A3A22'; g.lineWidth = 1; g.stroke();
    g.beginPath(); for (let i = a; i <= z; i++) g.lineTo(i * dx, sm2(i) + h * .25); g.strokeStyle = 'rgba(90,58,34,.35)'; g.lineWidth = h * .5; g.stroke();
    g.fillStyle = '#C99A5B'; for (let x = a * dx; x < W; x += h * .52) { const i = Math.round(x / dx); g.fillRect(x, sm2(i) - h * .88, h * .28, h * .4); }
    for (let t = 0, i = a; i <= z; t++, i += Math.round(H * .27 / dx)) {
      const x = i * dx, yy = sm2(i), w = h * 1.9, k = h * 2.1;
      g.fillStyle = '#E2BE85'; g.fillRect(x - w / 2, yy - k, w, k * 1.35); g.fillStyle = 'rgba(90,58,34,.28)'; g.fillRect(x, yy - k, w / 2, k * 1.35);
      g.strokeStyle = '#5A3A22'; g.lineWidth = 1; g.strokeRect(x - w / 2, yy - k, w, k * 1.35);
      g.fillStyle = '#5A3A22'; for (const s of [-.28, .12]) { g.beginPath(); g.roundRect(x + w * s, yy - k * .62, w * .17, k * .3, [w * .09, w * .09, 0, 0]); g.fill(); }
      g.fillStyle = '#C99A5B'; for (let c = 0; c < 4; c++) g.fillRect(x - w / 2 + c * w * .28, yy - k - h * .34, w * .16, h * .36);
    }
    g.restore();
  }
  function cielo(g, q, W, H) {
    const G = g.createLinearGradient(0, 0, 0, H * .85); G.addColorStop(0, css(q.sky[0])); G.addColorStop(1, css(q.sky[1])); g.fillStyle = G; g.fillRect(0, 0, W, H);
  }
  function sole(g, q, W, H, hero) {
    const st = W < H * .75, x = (st ? .34 : hero ? Math.max(q.sun[0], Math.min(.64, .285 + .32 * H / W)) : q.sun[0]) * W, y = (st ? .53 : q.sun[1]) * H, r = Math.min(H * .085, W * .11);
    g.fillStyle = css(q.sunc, .16); g.beginPath(); g.arc(x, y, r * 1.35, 0, 7); g.fill(); g.fillStyle = css(q.sunc, .95); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  function acqua(g, q, W, H, t) {
    if (q.k.water < .02) return;
    g.save(); g.globalAlpha = q.k.water;
    const y0 = H * .812, G = g.createLinearGradient(0, y0, 0, H); G.addColorStop(0, '#E4E9DF'); G.addColorStop(.5, '#B9CAC5'); G.addColorStop(1, '#6E8B8D'); g.fillStyle = G; g.fillRect(0, y0, W, H - y0);
    g.strokeStyle = 'rgba(40,66,73,.22)'; g.lineWidth = 1.2; g.beginPath();
    for (let j = 0; j < 46; j++) { const yy = y0 + (H - y0) * hash(j * 3.3) ** .8, w = W * (.02 + .07 * hash(j * 1.9)), x = ((hash(j * 7.1) * W + t * (4 + 7 * hash(j))) % (W + w)) - w; g.moveTo(x, yy); g.quadraticCurveTo(x + w / 2, yy + 2, x + w, yy); }
    g.stroke();
    const bx = W * .56 + Math.sin(t * .1) * W * .04, by = H * .885 + Math.sin(t * .9) * 1.6, s = H * .05;
    g.fillStyle = 'rgba(31,51,60,.18)'; g.beginPath(); g.ellipse(bx, by + s * .2, s * 1.6, s * .13, 0, 0, 7); g.fill();
    g.fillStyle = '#1F333C'; g.beginPath(); g.moveTo(bx - s * 1.6, by - s * .12); g.quadraticCurveTo(bx, by + s * .34, bx + s * 1.6, by - s * .16); g.quadraticCurveTo(bx, by + s * .1, bx - s * 1.6, by - s * .12); g.fill();
    g.fillRect(bx + s * .32, by - s * .85, s * .16, s * .9); g.beginPath(); g.moveTo(bx + s * .1, by - s * .82); g.lineTo(bx + s * .4, by - s * 1.12); g.lineTo(bx + s * .72, by - s * .82); g.fill();
    g.strokeStyle = '#1F333C'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(bx + s * .85, by - s * 1.5); g.lineTo(bx + s * .25, by + s * .3); g.stroke();
    g.fillStyle = '#C8402B'; g.beginPath(); g.arc(bx - s * .9, by - s * .38, s * .13, 0, 7); g.fill(); g.lineWidth = 1; g.beginPath(); g.moveTo(bx - s * .9, by - s * .5); g.lineTo(bx - s * .9, by - s * .8); g.lineTo(bx - s * .5, by); g.stroke();
    g.restore();
  }
  function spriteNebbia(c, s) {
    const m = document.createElement('canvas'); m.width = 640; m.height = 150; const g = m.getContext('2d');
    for (let j = 0; j < 16; j++) { const x = 110 + hash(j + s) * 420, y = 60 + hash(j * 3 + s) * 34, r = 48 + 60 * hash(j * 5 + s); g.save(); g.translate(x, y); g.scale(1.7, .42); const G = g.createRadialGradient(0, 0, 0, 0, 0, r); G.addColorStop(0, css(c, .42)); G.addColorStop(1, css(c, 0)); g.fillStyle = G; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); }
    return m;
  }
  function gru(g, x, y, s, f, col) {
    const w = Math.sin(f) * .75; g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#FDFBF4'; g.strokeStyle = col; g.lineWidth = .09;
    g.beginPath(); g.moveTo(-1.1, .05); g.quadraticCurveTo(0, -.32, 1.1, -.04); g.quadraticCurveTo(2, -.22, 2.75, -.14); g.lineTo(2.75, -.06); g.quadraticCurveTo(2, -.05, 1.1, .16); g.quadraticCurveTo(0, .4, -1.1, .05); g.fill(); g.stroke();
    for (const k of [1, .8]) { g.beginPath(); g.moveTo(.7, 0); g.quadraticCurveTo(.5 * k, -1.1 * w, -.4, -2.5 * w * k); g.quadraticCurveTo(-1, -2.1 * w * k, -1.1, -1.8 * w * k); g.quadraticCurveTo(-.6, -.7 * w, -.6, .05); g.closePath(); g.fillStyle = '#FDFBF4'; g.fill(); g.stroke(); g.beginPath(); g.moveTo(-.4, -2.5 * w * k); g.lineTo(-1.1, -1.8 * w * k); g.lineTo(-.85, -1.45 * w * k); g.closePath(); g.fillStyle = col; g.fill(); }
    g.beginPath(); g.moveTo(-1, .05); g.lineTo(-2.3, .16); g.stroke(); g.fillStyle = '#C8402B'; g.beginPath(); g.arc(2.72, -.17, .12, 0, 7); g.fill(); g.restore();
  }

  function statico(cv, nome) {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), W = Math.max(60, Math.round((r.width || 260) * d)), H = Math.max(60, Math.round((r.height || 300) * d));
    cv.width = W; cv.height = H; const g = cv.getContext('2d'), q = quadro(nome, W, H);
    cielo(g, q, W, H); sole(g, q, W, H); const m = spriteNebbia(q.mist, 3);
    for (let l = 0; l < L; l++) { if (l === 4) acqua(g, q, W, H, 0); strato(g, q, l, W, H, true); if (l < 4) g.drawImage(m, (hash(l) - .5) * W * .5, H * (.52 + l * .085), W * 1.3, H * .17); }
  }

  function vivo(cv, nome, fermo) {
    let W, H, cur, da, a, t0 = 0, strati = [], neb = [], vis = true, px = 0, py = 0, tx = 0, raf = 0; const g = cv.getContext('2d');
    const DUR = 1500;
    const cuoci = () => { strati = cur.ys.map((_, l) => { const c = document.createElement('canvas'); c.width = W; c.height = H; strato(c.getContext('2d'), cur, l, W, H, true); return c; }); neb = [1, 5, 9].map(s => spriteNebbia(cur.mist, s)); };
    const misura = () => { const r = cv.getBoundingClientRect(), d = Math.min(1.5, devicePixelRatio || 1); W = cv.width = Math.round(r.width * d); H = cv.height = Math.round(r.height * d); cur = quadro(nome, W, H); a = null; cuoci(); dis(performance.now()); };
    const dis = now => {
      const t = now / 1000; if (a) { const p = Math.min(1, (now - t0) / DUR); cur = fondi(da, a, p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2); if (p === 1) { cur = a; a = null; cuoci(); } }
      px += (tx - px) * .05; const sy = fermo ? 0 : Math.min(H, py * (W / cv.clientWidth || 1));
      cielo(g, cur, W, H); g.save(); g.translate(0, sy * .28); sole(g, cur, W, H, true); g.restore();
      for (let l = 0; l < L; l++) {
        const oy = sy * (.24 - l * .055), z = 1.04, ox = -px * (l + 1) * W * .0035;
        if (l === 4) { g.save(); g.translate(0, sy * .04); acqua(g, cur, W, H, fermo ? 0 : t); g.restore(); }
        g.save(); g.translate(ox, oy);
        if (a) strato(g, cur, l, W, H, false); else g.drawImage(strati[l], -W * (z - 1) / 2, 0, W * z, H * z);
        g.restore();
        if (l < 4) for (let k = 0; k < 2; k++) { const m = neb[(l + k) % 3], w = Math.max(W * .8, H * 1.2), v = (l + 2) * 5 * (k ? -.7 : 1), x = (((hash(l * 5 + k * 3) * (W + w) + (fermo ? 0 : t * v)) % (W + w)) + W + w) % (W + w) - w; g.drawImage(m, x, H * (.47 + l * .1 + k * .035) + oy, w, H * .2); }
      }
      if (!fermo) for (let j = 0; j < 5; j++) { const s = H * (.0105 + .003 * hash(j)), x = ((t * W * .022 + j * W * .045 + W * .42) % (W * 1.3)) - W * .1; gru(g, x, H * ((W < H * .75 ? .50 : .33) + .035 * Math.sin(t * .3 + j) + .03 * Math.abs(j - 2)), s, t * 4.2 + j * .9, '#22343C'); }
    };
    const giro = now => { raf = 0; if (vis) dis(now); if (vis && !fermo) raf = requestAnimationFrame(giro); };
    const via = () => { if (!raf) raf = requestAnimationFrame(giro); };
    new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) via(); }).observe(cv);
    let lw = 0, lh = 0; new ResizeObserver(() => { const r = cv.getBoundingClientRect(); if (Math.abs(r.width - lw) > 1 || Math.abs(r.height - lh) > 90) { lw = r.width; lh = r.height; misura(); via(); } }).observe(cv);
    if (!fermo) { addEventListener('scroll', () => { py = Math.max(0, scrollY); }, { passive: true }); addEventListener('pointermove', e => { tx = e.pointerType === 'touch' ? 0 : (e.clientX / innerWidth - .5) * 2; }, { passive: true }); }
    return { vai(n) { if (n === nome || !cur) { nome = n; return; } nome = n; const b = quadro(n, W, H); if (fermo) { cur = b; cuoci(); dis(0); return; } da = cur; a = b; t0 = performance.now(); via(); } };
  }
  return { vivo, statico, hash };
})();
