function criarRio(tela) {
  const g = tela.getContext('2d'), peca = document.createElement('canvas'), gp = peca.getContext('2d', { willReadFrequently: true }), ceu = document.createElement('canvas'), semRede = document.createElement('canvas'), gr = semRede.getContext('2d');
  let W, H, D, U, HZ, BY, MX, SX, SY, toques = [];
  let semente = 7; const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  const mix = (a, b, t) => a + (b - a) * t;
  const suave = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  const TINTA = '#1b0b08';
  function ajusta() {
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2);
    for (const c of [tela, peca, ceu, semRede]) { c.width = Math.round(W * D); c.height = Math.round(H * D); }
    const larga = W > H;
    U = Math.min(W / 390 * .98, H / 560);
    HZ = H * (larga ? .55 : .57); BY = HZ + H * .085; MX = W * (larga ? .56 : .6); SX = W * (larga ? .7 : .83); SY = HZ - 14 * U;
    pintaCeu();
  }
  function pintaCeu() {
    const c = ceu.getContext('2d'); c.setTransform(D, 0, 0, D, 0, 0);
    let l = c.createLinearGradient(0, 0, 0, HZ);
    [[0, '#6e4a63'], [.32, '#b56a6c'], [.62, '#e98a62'], [.86, '#ff9d4a'], [1, '#ffbd63']].forEach(([p, k]) => l.addColorStop(p, k));
    c.fillStyle = l; c.fillRect(0, 0, W, HZ + 1);
    let r = c.createRadialGradient(SX, SY, 0, SX, SY, 210 * U);
    r.addColorStop(0, 'rgba(255,246,205,1)'); r.addColorStop(.06, 'rgba(255,226,140,.95)'); r.addColorStop(.2, 'rgba(255,176,80,.45)'); r.addColorStop(1, 'rgba(255,140,60,0)');
    c.fillStyle = r; c.fillRect(0, 0, W, HZ);
    l = c.createLinearGradient(0, HZ, 0, H);
    [[0, '#f59a4e'], [.2, '#c9643c'], [.48, '#713323'], [.75, '#2d1310'], [1, '#120807']].forEach(([p, k]) => l.addColorStop(p, k));
    c.fillStyle = l; c.fillRect(0, HZ, W, H - HZ);
    semente = 11;
    const margem = sinal => {
      c.beginPath(); c.moveTo(0, HZ);
      for (let x = 0; x <= W + 4; x += 3) {
        const perto = 1 - Math.exp(-((x - SX) ** 2) / (2 * (46 * U) ** 2)) * .75;
        const h = (7 + 5 * Math.sin(x * .021) + 3 * Math.sin(x * .083 + 2) + 4 * rnd() + 13 * Math.max(0, Math.sin(x * .011 + 4)) ** 6) * U * perto;
        c.lineTo(x, HZ - sinal * h);
      }
      c.lineTo(W, HZ); c.closePath(); c.fill();
    };
    c.fillStyle = 'rgba(96,42,36,.92)'; margem(1);
    semente = 11; c.fillStyle = 'rgba(96,42,36,.38)'; margem(-.8);
  }
  const QUADROS = [
    [0.00, { q: [4, 72], p: [1, 112], c: [-4, 141], j1: [-17, 38], t1: [-21, 0], j2: [15, 38], t2: [18, 0], c1: [-15, 95], m1: [-27, 80], c2: [9, 93], m2: [-10, 74] }],
    [0.17, { q: [13, 65], p: [23, 104], c: [13, 133], j1: [-8, 34], t1: [-26, 0], j2: [30, 34], t2: [25, 0], c1: [29, 82], m1: [42, 62], c2: [38, 87], m2: [50, 68] }],
    [0.27, { q: [1, 64], p: [1, 104], c: [-10, 132], j1: [-24, 35], t1: [-29, 0], j2: [18, 33], t2: [27, 0], c1: [-21, 83], m1: [-42, 82], c2: [-8, 79], m2: [-30, 73] }],
    [0.37, { q: [-12, 69], p: [-30, 105], c: [-42, 131], j1: [-31, 38], t1: [-33, 0], j2: [9, 35], t2: [28, 0], c1: [-56, 114], m1: [-82, 128], c2: [-52, 101], m2: [-78, 108] }],
    [0.56, { q: [-9, 70], p: [-24, 108], c: [-33, 136], j1: [-29, 38], t1: [-33, 0], j2: [11, 36], t2: [27, 0], c1: [-48, 109], m1: [-73, 114], c2: [-43, 97], m2: [-66, 96] }],
    [0.72, { q: [2, 72], p: [-3, 112], c: [-10, 140], j1: [-19, 38], t1: [-26, 0], j2: [15, 38], t2: [22, 0], c1: [-19, 91], m1: [-37, 87], c2: [4, 87], m2: [-19, 80] }],
    [0.90, { q: [17, 64], p: [31, 101], c: [27, 130], j1: [-9, 34], t1: [-31, 0], j2: [31, 33], t2: [23, 0], c1: [11, 79], m1: [-16, 88], c2: [23, 74], m2: [2, 76] }]];
  function postura(p) {
    let i = 0; while (i < QUADROS.length - 2 && p > QUADROS[i + 1][0]) i++;
    const [p1, b] = QUADROS[i], [p2, cc] = QUADROS[i + 1], a = QUADROS[Math.max(0, i - 1)][1], d = QUADROS[Math.min(QUADROS.length - 1, i + 2)][1];
    const u = Math.min(1, Math.max(0, (p - p1) / (p2 - p1))), J = {};
    for (const n in b) J[n] = [0, 1].map(k => .5 * (2 * b[n][k] + (-a[n][k] + cc[n][k]) * u + (2 * a[n][k] - 5 * b[n][k] + 4 * cc[n][k] - d[n][k]) * u * u + (-a[n][k] + 3 * b[n][k] - 3 * cc[n][k] + d[n][k]) * u * u * u));
    return J;
  }
  function contorno(pts) {
    gp.beginPath(); const n = pts.length, meio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let m = meio(pts[n - 1], pts[0]); gp.moveTo(m[0], m[1]);
    for (let i = 0; i < n; i++) { m = meio(pts[i], pts[(i + 1) % n]); gp.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); }
    gp.fill();
  }
  function carne(a, b, perfil) {
    const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1, nx = dy / n, ny = -dx / n, um = [], outro = [];
    for (const [t, r1, r2] of perfil) { const x = a[0] + dx * t, y = a[1] + dy * t; um.push([x + nx * r1 * U * 1.14, y + ny * r1 * U * 1.14]); outro.unshift([x - nx * r2 * U * 1.14, y - ny * r2 * U * 1.14]); }
    contorno([[a[0] - dx / n * 2 * U, a[1] - dy / n * 2 * U], ...um, [b[0] + dx / n * 2 * U, b[1] + dy / n * 2 * U], ...outro]);
  }
  function punho(cot, m, dist = 5.5) { const dx = m[0] - cot[0], dy = m[1] - cot[1], n = Math.hypot(dx, dy) || 1; return [m[0] + dx / n * dist * U, m[1] + dy / n * dist * U]; }
  function desenhaMao(cot, m, aberta) {
    const a = Math.atan2(m[1] - cot[1], m[0] - cot[0]);
    gp.save(); gp.translate(m[0], m[1]); gp.rotate(a); if (Math.cos(a) < 0) gp.scale(1, -1); gp.scale(1.15 * U, 1.15 * U);
    const risco = (x1, y1, x2, y2, l) => { gp.lineWidth = l; gp.beginPath(); gp.moveTo(x1, y1); gp.quadraticCurveTo((x1 + x2) / 2 + .8, (y1 + y2) / 2 - .6, x2, y2); gp.stroke(); };
    if (aberta) {
      contorno([[-2, -2.6], [2.5, -3.8], [6.5, -3.4], [7.5, 0], [6.5, 3.4], [2, 3.4], [-2, 2.6]]);
      [[-2.5, 12, -5], [-.8, 13.5, -1.8], [.9, 13, 1.4], [2.5, 11, 4.4]].forEach(([y, x2, y2]) => risco(5.5, y, x2, y2, 1.7));
      risco(1.5, -2.6, 6.5, -7, 2.1);
    } else {
      contorno([[-2, -2.6], [2.5, -4], [7.5, -4], [10.5, -1.6], [10, 2.6], [7, 4.4], [2.5, 3.8], [-2, 2.6]]);
      risco(2, -3.2, 7, -4.4, 2.8);
    }
    gp.restore();
  }
  function corpo(J, aberta) {
    const { q, p } = J, c = [p[0] + (J.c[0] - p[0]) * .7, p[1] + (J.c[1] - p[1]) * .7];
    for (const [j, t] of [[J.j2, J.t2], [J.j1, J.t1]]) {
      carne(q, j, [[0, 10, 10], [.3, 9.6, 9.4], [.58, 8.6, 8.2], [.6, 6.6, 6.4], [.85, 5.4, 5.2], [1, 4.8, 4.8]]);
      carne(j, t, [[0, 4.8, 4.8], [.24, 7, 4.4], [.55, 5.2, 3.6], [.86, 2.8, 2.5], [1, 3, 2.8]]);
      contorno([[t[0] + 4 * U, t[1] - 4 * U], [t[0] + 4 * U, t[1] + 1 * U], [t[0] - 13 * U, t[1] + 1 * U], [t[0] - 13 * U, t[1] - 2 * U], [t[0] - 3 * U, t[1] - 5 * U]]);
    }
    carne(q, p, [[-.1, 9, 10], [.1, 10, 11.5], [.38, 8.6, 8.2], [.66, 13, 10], [.9, 13.5, 12], [1.08, 8, 8]]);
    const meio = [(p[0] + c[0]) / 2, (p[1] + c[1]) / 2];
    carne(p, c, [[0, 7, 7], [.5, 5.4, 5.4], [1, 5.2, 5.2]]);
    contorno([[p[0] - 12 * U, p[1] + 3 * U], [meio[0] - 6 * U, meio[1] + 1 * U], [meio[0], meio[1] - 4 * U], [meio[0] + 6 * U, meio[1] + 1 * U], [p[0] + 12 * U, p[1] + 3 * U], [p[0], p[1] + 9 * U]]);
    for (const [cot, mao, d, abre] of [[J.c2, J.m2, -3, aberta], [J.c1, J.m1, 3, false]]) {
      const omb = [p[0] + d * U, p[1] - 1 * U];
      carne(omb, cot, [[0, 6.8, 6.8], [.35, 5.4, 5], [.75, 4, 3.8], [1, 3.3, 3.3]]);
      carne(cot, mao, [[0, 3.4, 3.4], [.24, 4.4, 3.8], [.7, 3, 2.8], [1, 2.6, 2.6]]);
      desenhaMao(cot, mao, abre);
    }
    const inc = Math.atan2(c[0] - p[0], p[1] - c[1]) * .5;
    gp.save(); gp.translate(c[0], c[1]); gp.rotate(inc); gp.scale(1.08 * U, 1.08 * U);
    gp.beginPath(); gp.ellipse(0, 0, 8.4, 9.4, 0, 0, 7); gp.fill();
    contorno([[-6, -4], [-10.6, .5], [-8.6, 2], [-9, 5], [-6.5, 9], [-1, 9.5], [1, 0]]);
    gp.beginPath(); gp.ellipse(0, -5.6, 23, 4.3, -.07, 0, 7); gp.fill();
    contorno([[-11.5, -6], [-10, -15], [-3.5, -19.5], [5.5, -18.5], [11, -7.5]]);
    gp.restore();
  }
  function filho(em, olha, t) {
    const respira = Math.sin(t * 1.7) * .8;
    const q = em(112, 24), p = em(105, 56 + respira), j = em(87, 49), pe = em(78, 20), cot = em(94, 39 + respira), mao = em(85, 45), c = em(101, 72 + respira);
    carne(q, j, [[0, 7.5, 7.5], [.5, 5.6, 5.6], [1, 4, 4]]);
    carne(j, pe, [[0, 3.8, 3.8], [.3, 4.2, 3.2], [1, 2.4, 2.4]]);
    carne(q, p, [[0, 9, 9], [.45, 7.4, 8], [.85, 8.6, 8], [1.05, 6, 6]]);
    carne(p, c, [[0, 4.6, 4.6], [1, 3.8, 3.8]]);
    carne(p, cot, [[0, 4.4, 4.4], [1, 2.8, 2.8]]);
    carne(cot, mao, [[0, 2.8, 2.8], [1, 2, 2]]);
    gp.beginPath(); gp.arc(...punho(cot, mao, 2), 3 * U, 0, 7); gp.fill();
    gp.save(); gp.translate(c[0], c[1]); gp.rotate(-.06 + olha * .3); gp.scale(U, U);
    gp.beginPath(); gp.ellipse(0, 0, 9.8, 10.4, 0, 0, 7); gp.fill();
    contorno([[-7, -3], [-11.4, 1.5], [-9.4, 3], [-9.4, 6], [-6, 9.5], [0, 10], [2, 0]]);
    contorno([[-10, -4], [-9.5, -9], [-5, -10.5], [-3, -13], [1, -10.8], [8, -9], [11, -1], [9.5, 6], [4, -4], [-4, -7]]);
    gp.restore();
  }
  function linha(pts, fecha) { gp.beginPath(); pts.forEach((q, i) => i ? gp.lineTo(q[0], q[1]) : gp.moveTo(q[0], q[1])); if (fecha) gp.closePath(); gp.stroke(); }
  function peixe(x, y, tam, giro, t) {
    gp.save(); gp.translate(x, y); gp.rotate(giro); gp.scale(tam, tam);
    gp.beginPath(); gp.ellipse(0, 0, 10, 3.6, 0, 0, 7); gp.fill();
    const a = Math.sin(t * 14 + x) * 3; gp.beginPath(); gp.moveTo(-8, 0); gp.lineTo(-16, -5 + a); gp.lineTo(-14, a * .5); gp.lineTo(-16, 5 + a); gp.fill();
    gp.restore();
  }
  const onda = (x, f, t) => {
    const a = (.5 + 10 * f) * U, l = (34 + 190 * f) * U, v = 1.5 - .7 * f, k = f * 37;
    return a * (Math.sin(x / l * 6.283 + t * v + k) * .72 + Math.sin(x / (l * .43) * 6.283 - t * v * 1.5 + k * 2.3) * .34 + Math.sin(x / (l * .19) * 6.283 + t * v * 2.1 + k * 5) * .12);
  };
  const tom = f => {
    const paradas = [[0, 246, 156, 80], [.18, 208, 104, 62], [.45, 126, 57, 37], [.72, 56, 24, 19], [1, 20, 9, 8]];
    let i = 0; while (i < paradas.length - 2 && f > paradas[i + 1][0]) i++;
    const a = paradas[i], b = paradas[i + 1], u = (f - a[0]) / (b[0] - a[0]);
    return [1, 2, 3].map(k => Math.round(mix(a[k], b[k], u)));
  };
  function rio(t) {
    const N = 24;
    for (let i = 0; i <= N; i++) {
      const f = i / N, y = HZ + (H - HZ) * Math.pow(f, 1.45), passo = 7, pts = [];
      for (let x = -passo; x <= W + passo; x += passo) pts.push([x, y + onda(x, f, t)]);
      const [r, gg, b] = tom(Math.pow(f, .9));
      const faixa = g.createLinearGradient(0, y - 8 * U, 0, y + (10 + 40 * f) * U);
      faixa.addColorStop(0, `rgb(${Math.min(255, r + 16)},${gg + 8},${b + 4})`); faixa.addColorStop(1, `rgb(${Math.round(r * .84)},${Math.round(gg * .82)},${Math.round(b * .84)})`);
      g.fillStyle = faixa; g.beginPath(); g.moveTo(-passo, H); pts.forEach(q => g.lineTo(q[0], q[1])); g.lineTo(W + passo, H); g.fill();
      const luz = g.createLinearGradient(0, 0, W, 0), c0 = Math.min(.98, Math.max(.02, SX / W)), larg = (.06 + .2 * f);
      const fraca = .24 * (1 - f * .75), forte = .95 * (1 - f * .6);
      luz.addColorStop(0, `rgba(255,190,140,${fraca})`); luz.addColorStop(Math.max(.01, c0 - larg), `rgba(255,190,140,${fraca})`);
      luz.addColorStop(c0, `rgba(255,232,165,${forte})`); luz.addColorStop(Math.min(.99, c0 + larg), `rgba(255,190,140,${fraca})`); luz.addColorStop(1, `rgba(255,190,140,${fraca})`);
      g.strokeStyle = luz; g.lineWidth = .6 + 1.3 * f; g.beginPath(); pts.forEach((q, k) => k ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke();
    }
  }
  function desenha(p, t, ponteiro) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(ceu, 0, 0);
    g.setTransform(D, 0, 0, D, 0, 0);
    rio(t);
    gp.setTransform(1, 0, 0, 1, 0, 0); gp.clearRect(0, 0, peca.width, peca.height); gp.setTransform(D, 0, 0, D, 0, 0);
    gp.fillStyle = gp.strokeStyle = TINTA; gp.lineCap = gp.lineJoin = 'round';
    const fb = Math.pow((BY - HZ) / (H - HZ), 1 / 1.45);
    const sobeDesce = onda(MX, fb, t) * .55, rola = Math.atan2(onda(MX + 60 * U, fb, t) - onda(MX - 60 * U, fb, t), 120 * U) * .45;
    const noBarco = q => { const x = q[0], y = q[1]; return [MX + x * U * Math.cos(rola) + y * U * Math.sin(rola), BY + sobeDesce + x * U * Math.sin(rola) - y * U * Math.cos(rola)]; };
    const corpoEm = pp => { const J = postura(pp), r = {}; for (const n in J) r[n] = noBarco([J[n][0], J[n][1] + 8]); return r; };
    const J = corpoEm(p);
    corpo(J, p > .39 && p < .72);
    filho((x, y) => noBarco([x, y]), suave(.38, .55, p) * (1 - suave(.86, .97, p)), t);
    const b = (x, y) => noBarco([x, -y]);
    gp.beginPath(); gp.moveTo(...b(-150, -32)); gp.quadraticCurveTo(...b(-6, -7), ...b(146, -35));
    gp.bezierCurveTo(...b(124, -4), ...b(92, 12), ...b(26, 13)); gp.bezierCurveTo(...b(-50, 15), ...b(-116, 1), ...b(-150, -32)); gp.fill();
    gr.clearRect(0, 0, semRede.width, semRede.height); gr.drawImage(peca, 0, 0);
    const voo = suave(.36, .57, p), cai = suave(.66, .79, p), sobe = suave(.8, .96, p), mao = punho(J.c1, J.m1), mao2 = punho(J.c2, J.m2);
    const cabe = Math.min(1, MX / (300 * U)), solta = corpoEm(.37).m1, alvo = [MX - 152 * U * cabe, BY - 168 * U], agua = [MX - 190 * U * cabe, BY + 36 * U];
    const empurra = q => {
      if (!ponteiro) return q;
      const dx = q[0] - ponteiro[0], dy = q[1] - ponteiro[1], d = Math.hypot(dx, dy), alc = 80 * U;
      if (d < alc && d > .1) { const f = (alc - d) / alc; return [q[0] + dx / d * f * 30 * U, q[1] + dy / d * f * 30 * U]; }
      return q;
    };
    if (p < .39) {
      const antesM = corpoEm(Math.max(0, p - .06)).m1, meio = [(mao[0] + mao2[0]) / 2, (mao[1] + mao2[1]) / 2];
      const abre = suave(.27, .39, p);
      const rabo = [meio[0] + (antesM[0] - J.m1[0]) * 1.1 + 4 * U * Math.sin(t * 2), meio[1] + (antesM[1] - J.m1[1]) * .5 + mix(62, 34, abre) * U];
      const pontas = Array.from({ length: 22 }, (_, i) => { const k = i / 21 - .5; return [rabo[0] + k * (30 + 40 * abre) * U, rabo[1] - Math.abs(k) * 16 * U + 5 * U * Math.sin(i * 7)]; });
      const topo = i => [mix(mao[0], mao2[0], i / 21), mix(mao[1], mao2[1], i / 21)];
      gp.globalAlpha = .28; gp.beginPath(); gp.moveTo(...mao); pontas.forEach(q => gp.lineTo(...q)); gp.lineTo(...mao2); gp.fill();
      gp.globalAlpha = .75; gp.lineWidth = .75 * U;
      pontas.forEach((q, i) => { const o = topo(i); gp.beginPath(); gp.moveTo(...o); gp.quadraticCurveTo((o[0] + q[0]) / 2 + (i / 21 - .5) * 34 * U, (o[1] + q[1]) / 2, ...q); gp.stroke(); });
      gp.globalAlpha = 1; pontas.forEach(q => { gp.beginPath(); gp.arc(q[0], q[1], 1.5 * U, 0, 7); gp.fill(); });
      gp.lineWidth = 1.2 * U; linha(pontas);
    }
    let cx = 0, cy = 0;
    if (p >= .37 && sobe < 1) {
      cx = mix(mix(solta[0], alvo[0], voo), agua[0], cai); cy = mix(mix(solta[1], alvo[1], voo) - Math.sin(voo * Math.PI) * 30 * U, agua[1], cai);
      const R = mix(mix(16, 128 * cabe, voo), 120 * cabe, cai) * U, achata = mix(mix(.95, .7, voo), .2, cai), giro = mix(-.45, -.1, voo) * (1 - cai);
      const comprida = 1 + 1.1 * (1 - suave(.38, .55, p)), rumo = Math.atan2(alvo[1] - solta[1], alvo[0] - solta[0]);
      const ur = Math.cos(rumo), vr = Math.sin(rumo);
      const raio = a => R * (1 + .13 * Math.sin(3 * a + 1.4 + t * 1.3) + .08 * Math.sin(5 * a - t * 1.9) + .045 * Math.sin(9 * a + 2));
      const no = (a, u) => {
        const aa = a + .2 * Math.sin(u * 3.4 + a * 2 + t) * (1 - cai) * u, r = raio(aa) * u;
        let x = Math.cos(aa) * r, y = Math.sin(aa) * r * achata - (1 - cai) * Math.sin(u * 3.1) * 16 * U * voo * Math.cos(a * 2 + t * 1.5);
        [x, y] = [x * Math.cos(giro) - y * Math.sin(giro), x * Math.sin(giro) + y * Math.cos(giro)];
        const ao = (x * ur + y * vr) * comprida, lado = (-x * vr + y * ur) / Math.sqrt(comprida);
        return empurra([cx + ao * ur - lado * vr, cy + ao * vr + lado * ur]);
      };
      const some = 1 - suave(.8, .84, p), borda = Array.from({ length: 96 }, (_, i) => no(i / 96 * 6.2832, 1));
      gp.globalAlpha = .09 * some; gp.beginPath(); borda.forEach((q, i) => i ? gp.lineTo(...q) : gp.moveTo(...q)); gp.fill();
      gp.lineWidth = .65 * U; gp.globalAlpha = .5 * some;
      for (let i = 0; i < 44; i++) { const a = i / 44 * 6.2832; linha(Array.from({ length: 11 }, (_, k) => no(a + (k % 2) * .022, k / 10))); }
      for (const u of [.22, .36, .5, .63, .75, .86, .94]) linha(Array.from({ length: 72 }, (_, i) => no(i / 72 * 6.2832, u)), true);
      gp.lineWidth = 1.9 * U; gp.globalAlpha = .92 * some; linha(borda, true);
      for (let i = 0; i < 96; i += 4) { gp.beginPath(); gp.arc(borda[i][0], borda[i][1], 1.7 * U, 0, 7); gp.fill(); }
      gp.globalAlpha = 1;
    }
    const boca = [MX - Math.min(170 * U, MX - 66 * U), BY + sobeDesce - mix(-8, 28, sobe) * U];
    const ponta = [mix(cx, boca[0], sobe), mix(cy, boca[1], sobe)];
    const frente = mao[0] < mao2[0] ? mao : mao2, tras = frente === mao ? mao2 : mao;
    if (p >= .37) {
      const fim = sobe > 0 ? empurra(ponta) : ponta, da = sobe > 0 ? frente : mao;
      gp.lineWidth = 1.2 * U; gp.beginPath(); gp.moveTo(...da); gp.quadraticCurveTo((da[0] + fim[0]) / 2, (da[1] + fim[1]) / 2 + mix(22, 3, sobe) * U, ...fim); gp.stroke();
      if (sobe > 0) { gp.beginPath(); gp.moveTo(...frente); gp.lineTo(...tras); gp.quadraticCurveTo(tras[0] + 16 * U, tras[1] + 24 * U, tras[0] + 3 * U, BY + sobeDesce - 6 * U); gp.stroke(); }
    }
    if (sobe > 0) {
      gp.globalAlpha = sobe;
      const giro = .1 * Math.sin(t * 1.7), dx = ponta[0] - frente[0], dy = ponta[1] - frente[1], dm = Math.hypot(dx, dy) || 1;
      const ex = dx / dm * Math.cos(giro) - dy / dm * Math.sin(giro), ey = dx / dm * Math.sin(giro) + dy / dm * Math.cos(giro), L = 92 * U;
      const saco = (a, u) => {
        const s = u * (64 + 20 * Math.cos(a * 1.42)) / 84;
        const tx = ex * .6 * (1 - 1.6 * s), ty = ey * .6 * (1 - 1.6 * s) + 1.44 * Math.pow(s, .6), tm = Math.hypot(tx, ty) || 1;
        const lado = (a * 42 * Math.pow(Math.sin(u * 2.35), .85) * (1 + .1 * Math.sin(t * 4.5 + u * 8 + a * 3)) + Math.sin(t * 2.4 - u * 3.2) * 7 * u) * U;
        return empurra([ponta[0] + L * ex * .6 * (s - .8 * s * s) - ty / tm * lado, ponta[1] + L * (ey * .6 * (s - .8 * s * s) + .9 * Math.pow(s, 1.6)) + tx / tm * lado]);
      };
      const fio = (a) => Array.from({ length: 14 }, (_, k) => saco(a, k / 13)), volta = (u) => Array.from({ length: 25 }, (_, i) => saco(i / 12 - 1, u));
      gp.lineWidth = .7 * U;
      for (let i = -6; i <= 6; i++) linha(fio(i / 6));
      for (const u of [.24, .38, .52, .66, .8, .91]) linha(volta(u));
      gp.lineWidth = 1.6 * U; linha(fio(-1)); linha(fio(1)); gp.lineWidth = 1.8 * U; linha(volta(1));
      for (let i = 0; i <= 12; i++) { const q = saco(i / 6 - 1, 1); gp.beginPath(); gp.arc(q[0], q[1] + (i % 2) * 1.6 * U, 1.9 * U, 0, 7); gp.fill(); }
      [[-.34, .56, .2], [.24, .46, -.5], [.02, .72, .05], [.42, .66, 2.9], [-.2, .38, 3.4], [-.46, .74, -.2], [.1, .6, 3.1]].forEach(([a, u, ang], i) => { const q = saco(a, u); peixe(q[0], q[1], 1.1 * U, ang + Math.sin(t * 9 + i) * .25, t + i); });
      for (let i = 0; i < 14; i++) { const f = (t * .9 + i * .173) % 1, q = saco((i % 7 - 3) / 3.4, .96); gp.beginPath(); gp.arc(q[0], q[1] + f * 22 * U, 1.3 * U * (1 - f), 0, 7); gp.fill(); }
      const agr = BY + sobeDesce + 24 * U, some = gp.createLinearGradient(0, agr, 0, agr + 14 * U);
      some.addColorStop(0, 'rgba(0,0,0,0)'); some.addColorStop(1, 'rgba(0,0,0,.6)');
      gp.save(); gp.globalCompositeOperation = 'destination-out'; gp.globalAlpha = 1; gp.fillStyle = some; gp.fillRect(ponta[0] - 90 * U, agr, 150 * U, 120 * U); gp.restore();
      gp.globalAlpha = 1;
    }
    for (let i = 0; i < 2; i++) {
      const f = (t * .22 + i * .53) % 1;
      if (f < .16) { const k = f / .16, x = MX - (170 - i * 290) * U + k * 26 * U, y = BY + (30 + i * 14) * U - Math.sin(k * Math.PI) * 26 * U; peixe(x, y, .7 * U, -1 + k * 2, t); }
    }
    const linhaAgua = BY + sobeDesce + 10 * U, alto = Math.min(H - linhaAgua, 240 * U);
    for (let dy = 0; dy < alto; dy += 3) {
      const sy = linhaAgua - dy * 1.15 - 3; if (sy < 0) break;
      g.globalAlpha = .42 * (1 - dy / alto) * (.6 + .4 * Math.sin(dy / U * .34 - t * 2.6));
      g.setTransform(1, 0, 0, 1, 0, 0);
      const desvio = (Math.sin(dy / U * .13 + t * 2.1) * (1.5 + dy * .06) + Math.sin(dy / U * .41 - t * 3.2) * 2.5) * D;
      g.drawImage(semRede, 0, Math.round(sy * D), peca.width, Math.ceil(3 * D), desvio, Math.round((linhaAgua + dy) * D), peca.width, Math.ceil(3 * D));
    }
    g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = 1;
    const anel = (x, y, idade, forca) => { for (let k = 0; k < 3; k++) { const a = idade - k * .22; if (a <= 0 || a > 1.5) continue; g.strokeStyle = `rgba(255,214,165,${(1 - a / 1.5) * .6 * forca})`; g.lineWidth = 1.3; g.beginPath(); g.ellipse(x, y, (12 + a * 95) * U, (3 + a * 21) * U, 0, 0, 7); g.stroke(); } };
    if (sobe > .3) for (let k = 0; k < 2; k++) anel(boca[0] - 3 * U, BY + sobeDesce + 30 * U, (t * .6 + k * .75) % 1.5 + .05, .7 * sobe);
    if (p > .76 && p < .97) {
      const id = (p - .76) * 7; anel(agua[0], agua[1] + 4 * U, id, 1);
      const sobeGota = Math.sin(Math.min(1, id / .8) * Math.PI);
      g.fillStyle = `rgba(255,226,185,${Math.max(0, 1 - id / .9)})`;
      for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283, rr = 112 * U * cabe * (1 + .2 * id); g.beginPath(); g.arc(agua[0] + Math.cos(a) * rr, agua[1] + Math.sin(a) * rr * .2 - sobeGota * (6 + (i * 37 % 17)) * U, 1.6 * U, 0, 7); g.fill(); }
    }
    toques = toques.filter(q => t - q[2] < 2);
    for (const q of toques) anel(q[0], q[1], t - q[2], 1);
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(peca, 0, 0); g.setTransform(D, 0, 0, D, 0, 0);
    g.fillStyle = 'rgba(64,26,18,.86)'; g.beginPath();
    const margemX = 112 * U, marola = i => { const x = MX - margemX + i / 40 * margemX * 2; return [x, BY + sobeDesce + (x - MX) * Math.tan(rola) + (5 + 2.6 * Math.sin(x / (13 * U) + t * 3.1) + 1.3 * Math.sin(x / (6 * U) - t * 4)) * U + (1 - Math.sin(i / 40 * Math.PI)) * 2 * U]; };
    for (let i = 0; i <= 40; i++) i ? g.lineTo(...marola(i)) : g.moveTo(...marola(i));
    for (let i = 40; i >= 0; i--) { const [x, y] = marola(i); g.lineTo(x, y + 9 * Math.sin(i / 40 * Math.PI) * U); }
    g.fill();
    g.strokeStyle = 'rgba(255,190,130,.6)'; g.lineWidth = 1.1; g.beginPath();
    for (let i = 4; i <= 36; i++) i > 4 ? g.lineTo(...marola(i)) : g.moveTo(...marola(i));
    g.stroke();
  }
  function amostra(N, n0, grava, altoMundo) {
    const d = gp.getImageData(0, 0, peca.width, peca.height).data, cheios = [], esc = altoMundo / H;
    for (let y = 0; y < peca.height; y += 2) for (let x = 0; x < peca.width; x += 2) if (d[(y * peca.width + x) * 4 + 3] > 90) cheios.push(x, y);
    semente = 97;
    const agua = [[245, 154, 78], [201, 100, 60], [113, 51, 35]];
    for (let i = 0; i < N; i++) {
      let x, y, c;
      if (i >= n0 && cheios.length) { const k = Math.floor(rnd() * cheios.length / 2) * 2; x = cheios[k] / D; y = cheios[k + 1] / D; c = rnd() < .2 ? [150, 70, 40] : [55, 22, 14]; }
      else { x = rnd() * W * 1.2 - W * .1; const f = rnd() ** 1.7; y = HZ + f * (H - HZ) * .72 + (rnd() - .5) * 22 * U; const k = Math.min(1.999, f * 2), j = Math.floor(k), cl = Math.max(0, f - .35) * 1.4, sol = Math.abs(x - SX) < (20 + 60 * f) * U * rnd() * 2; c = [0, 1, 2].map(n => mix(sol ? [255, 215, 135][n] : mix(agua[j][n], agua[j + 1][n], k - j), [243, 239, 232][n], Math.min(.85, cl * rnd() * 2))); }
      grava(i, (x - W / 2) * esc, (H / 2 - y) * esc, c);
    }
  }
  ajusta();
  return { ajusta, desenha, amostra, toque: (x, y, t) => { if (y > HZ && gp.getImageData(x * D, y * D, 1, 1).data[3] < 90) toques.push([x, y, t]); } };
}
