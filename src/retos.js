/* ══ Retos de los 6 laboratorios de umh8704: se GENERAN y se CORRIGEN por código (lógica pura, sin DOM; se prueba en Node: tests/retos_test.cjs).
   Un reto guarda DATOS, no frases: el enunciado es una referencia a LABS[lab].retos[plantilla] y sus huecos ({0}, {1}…) son números,
   textos {es,en,pt} o plantillas anidadas {t, a}. La interfaz lo traduce al pintar, en el idioma del momento.
   Misma semilla → mismo reto (el profesorado puede reproducir cualquier variante). ══ */

/* semilla a partir de un texto (FNV-1a de 32 bits) */
function hashStr(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const elige = (r, a) => a[Math.floor(r() * a.length)];
function mezcla(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* opción múltiple: la correcta y los distractores, mezclados; devuelve {opc, ok} */
function om(r, buena, malas) { const o = mezcla([buena, ...malas], r); return {opc: o, ok: o.indexOf(buena)}; }
const entre = (r, a, b, paso = 1) => a + Math.floor(r() * (Math.floor((b - a) / paso) + 1)) * paso;

/* formato de números dentro de los retos: cadenas ya con la coma o el punto de cada idioma, para que la interfaz no redondee */
const fx = (x, d = 1) => { const s = Number(x).toFixed(d); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const nfr = (x, d = 1) => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : fx(x, d);
const num2 = x => { const s = String(+Number(x).toPrecision(6)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const lst = (arr, d = 0) => { const f = x => Number(x).toFixed(d); return {es: arr.map(x => f(x).replace('.', ',')).join('; '), en: arr.map(f).join(', '), pt: arr.map(x => f(x).replace('.', ',')).join('; ')}; };
const lstPc = arr => { const f = x => String(x); return {es: arr.map(x => f(x).replace('.', ',') + ' %').join('; '), en: arr.map(x => f(x) + ' %').join(', '), pt: arr.map(x => f(x).replace('.', ',') + ' %').join('; ')}; };
const pcn = (x, d = null) => { const f = fx(x, d === null ? (Number.isInteger(x) ? 0 : 1) : d); return {es: f.es + ' %', en: f.en + ' %', pt: f.pt + ' %'}; };
const mulx = x => { const f = fx(x, 1); return {es: '×' + f.es, en: '×' + f.en, pt: '×' + f.pt}; };
const letras = ['A', 'B', 'C'];


/* plantillas de post-test de cada laboratorio (la «pre» es el reto de predicción, siempre el primero) */
const PLANTILLAS = {hlb: ['mezcla', 'fraccion', 'gramos', 'inverso'], lote: ['masa', 'agua', 'stock', 'ppm'], ph: ['ph', 'ratio', 'neutra', 'phmax'],
  stokes: ['vel', 'tiempo', 'eta', 'factor'], reologia: ['visc', 'indice', 'razon', 'esf'], solar: ['bloq', 'pasa', 'tiempo', 'masa']};
/* tema del programa que trabaja cada plantilla */
const _tm = (t, pl) => Object.fromEntries(['pre', ...pl].map(p => [p, t]));
const TEMA_PL = {hlb: _tm('A1', PLANTILLAS.hlb), lote: _tm('A2', PLANTILLAS.lote), ph: _tm('A3', PLANTILLAS.ph), stokes: _tm('B1', PLANTILLAS.stokes), reologia: _tm('B2', PLANTILLAS.reologia), solar: _tm('B3', PLANTILLAS.solar)};

/* tres cifras significativas con coma o punto según el idioma */
const sig3 = x => { const s = String(+Number(x).toPrecision(3)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const veces = (k, mayor = true) => ({es: `${k} veces ${mayor ? 'mayor' : 'menor'}`, en: `${k} times ${mayor ? 'higher' : 'lower'}`, pt: `${k} vezes ${mayor ? 'maior' : 'menor'}`});
const por = k => ({es: '×' + k, en: '×' + k, pt: '×' + k});
const eligeN = (r, a, n) => mezcla(a, r).slice(0, n);
/* notación científica con coma o punto según el idioma */
const _sup = n => String(n).replace(/-/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const cient = x => { const [m, e] = Number(x).toExponential(2).split('e'), ms = String(+m), ex = _sup(+e); return {es: `${ms.replace('.', ',')}·10${ex}`, en: `${ms}×10${ex}`, pt: `${ms.replace('.', ',')}·10${ex}`}; };


/* generadores: cada uno recibe el PRNG de su semilla y devuelve el reto como datos (tipo, opciones, respuesta, huecos del enunciado y de la solución).
   Las cifras salen siempre de src/nucleo.js. «clave» y «numeros» son lo que el tutor no puede decir. */
const R6 = x => Math.round(x * 1e6) / 1e6;
const R1 = x => Math.round(x * 10) / 10;
const R2 = x => Math.round(x * 100) / 100;
const PARES_HLB = [[15, 4], [16, 5], [14, 4], [15, 5], [12, 4]];
const GEN = {
  /* ── 1 · HLB ── */
  hlb: (() => {
    const O = LABS.hlb.op;
    return {
      pre: r => { const [hA, hB] = elige(r, PARES_HLB);
        return {tipo: 'om', ...om(r, O.sube, [O.baja, O.igual, O.supera]), a: [hA, hB], solA: [], clave: [O.sube], numeros: [hA], data: {hA, hB}}; },
      mezcla: r => { const [hA, hB] = elige(r, PARES_HLB), mA = elige(r, [20, 30, 40, 60, 70]), mB = elige(r, [30, 40, 60, 80]), x = hlbMezcla(mA, hA, mB, hB);
        return {tipo: 'num', ok: x, tolAbs: 0.1, unidad: '', a: [mA, hA, mB, hB], solA: [mA, hA, mB, hB, nfr(x, 2)], numeros: [x], data: {mA, hA, mB, hB}}; },
      fraccion: r => { const [hA, hB] = elige(r, PARES_HLB), req = elige(r, [8, 9, 10, 11]), x = fracAlta(req, hA, hB) * 100;
        return {tipo: 'num', ok: x, tolAbs: 0.5, unidad: '%', a: [req, hA, hB], solA: [req, hA, hB, nfr(x, 1)], numeros: [x], data: {req, hA, hB}}; },
      gramos: r => { const [hA, hB] = elige(r, PARES_HLB), req = elige(r, [8, 9, 10, 11]), total = elige(r, [50, 100, 200, 250]), x = gramosAlta(total, req, hA, hB);
        return {tipo: 'num', ok: x, tolAbs: 0.3, unidad: 'g', a: [req, total, hA, hB], solA: [req, total, hA, hB, nfr(x, 1)], numeros: [x], data: {req, total, hA, hB}}; },
      inverso: r => { const [hA, hB] = elige(r, PARES_HLB), pct = elige(r, [25, 40, 50, 60, 75]), f = pct / 100, mix = R2(f * hA + (1 - f) * hB), x = hlbOtro(f, hA, mix);
        return {tipo: 'num', ok: x, tolAbs: 0.1, unidad: '', a: [pct, hA, num2(mix)], solA: [pct, hA, num2(mix), nfr(x, 1)], numeros: [x], data: {pct, hA, hB, mix}}; }
    };
  })(),

  /* ── 2 · lote ── */
  lote: (() => {
    const O = LABS.lote.op;
    return {
      pre: r => { const l1 = elige(r, [250, 500]), pc = elige(r, [1, 2, 5]), l2 = elige(r, [1000, 2000]);
        return {tipo: 'om', ...om(r, O.igual, [O.dup, O.mitad, O.baja]), a: [l1, pc, l2], solA: [], clave: [O.igual], numeros: [pc], data: {l1, pc, l2}}; },
      masa: r => { const pc = elige(r, [0.5, 1, 2, 5, 10]), lote = elige(r, [250, 500, 1000, 2500]), x = masaPct(pc, lote);
        return {tipo: 'num', ok: x, tolRel: 0.01, unidad: 'g', a: [num2(pc), lote], solA: [num2(pc), lote, nfr(x, 2)], numeros: [x], data: {pc, lote}}; },
      agua: r => { const lote = elige(r, [200, 500, 1000, 2000]), p1 = elige(r, [15, 20, 25]), p2 = elige(r, [3, 5, 6]), p3 = elige(r, [3, 5, 8]), x = aguaCsp(lote, p1, p2, p3);
        return {tipo: 'num', ok: x, tolRel: 0.01, unidad: 'g', a: [lote, p1, p2, p3], solA: [lote, p1, p2, p3, nfr(x, 1)], numeros: [x], data: {lote, p1, p2, p3}}; },
      stock: r => { const c1 = elige(r, [5, 10, 20]), v = elige(r, [200, 500, 1000]), c2 = elige(r, [0.2, 0.5, 1]), x = volStock(c1, v, c2);
        return {tipo: 'num', ok: x, tolRel: 0.02, unidad: 'mL', a: [c1, v, num2(c2)], solA: [c1, v, num2(c2), nfr(x, 1)], numeros: [x], data: {c1, v, c2}}; },
      ppm: r => { const g = elige(r, [200, 500, 1000, 2500]), ppm = elige(r, [500, 1000, 2000, 5000]), x = mgPpm(g, ppm);
        return {tipo: 'num', ok: x, tolRel: 0.01, unidad: 'mg', a: [g, ppm], solA: [g, ppm, nfr(x, 1)], numeros: [x], data: {g, ppm}}; }
    };
  })(),

  /* ── 3 · pH ── */
  ph: (() => {
    const O = LABS.ph.op;
    return {
      pre: r => { const pKa = elige(r, [4.2, 4.8]), p1 = R1(pKa + 1), p2 = R1(pKa + 2);
        return {tipo: 'om', ...om(r, O.d10, [O.a10, O.igual, O.mitad]), a: [num2(pKa), num2(p1), num2(p2)], solA: [], clave: [O.d10], numeros: [pctNoIon(pKa, p1) / pctNoIon(pKa, p2)], data: {pKa, p1, p2}}; },
      ph: r => { const pKa = elige(r, [4.2, 4.8, 6.1, 7.2]), [b, a] = elige(r, [[1, 1], [2, 1], [1, 2], [10, 1], [1, 10], [3, 2], [5, 4]]), x = phTampon(pKa, b, a);
        return {tipo: 'num', ok: x, tolAbs: 0.05, unidad: '', a: [num2(pKa), b, a], solA: [num2(pKa), b, a, nfr(x, 2)], numeros: [x], data: {pKa, b, a}}; },
      ratio: r => { const pKa = elige(r, [4.2, 4.8, 6.1, 7.2]), dl = elige(r, [-1, -0.5, 0.5, 1, 1.5]), pH = R1(pKa + dl), x = ratioBA(pKa, pH);
        return {tipo: 'num', ok: x, tolRel: 0.03, unidad: '', a: [num2(pKa), num2(pH)], solA: [num2(pKa), num2(pH), nfr(x, 2)], numeros: [x], data: {pKa, pH}}; },
      neutra: r => { const pKa = elige(r, [4.2, 4.8]), pH = elige(r, [4.5, 5, 5.5, 6, 6.5]), x = pctNoIon(pKa, pH);
        return {tipo: 'num', ok: x, tolAbs: 0.5, unidad: '%', a: [num2(pKa), num2(pH)], solA: [num2(pKa), num2(pH), nfr(x, 1)], numeros: [x], data: {pKa, pH}}; },
      phmax: r => { const pKa = elige(r, [4.2, 4.8]), pct = elige(r, [10, 20, 30, 50, 60]), f = pct / 100, x = phMaxNoIon(pKa, f);
        return {tipo: 'num', ok: x, tolAbs: 0.05, unidad: '', a: [num2(pKa), pct], solA: [num2(pKa), pct, num2(f), nfr(x, 2)], numeros: [x], data: {pKa, pct}}; }
    };
  })(),

  /* ── 4 · Stokes ── */
  stokes: (() => {
    const O = LABS.stokes.op;
    return {
      pre: r => { const rr = elige(r, [2, 4, 6, 10]);
        return {tipo: 'om', ...om(r, O.cuarta, [O.mitad, O.igual, O.doble]), a: [rr, rr / 2], solA: [], clave: [O.cuarta], numeros: [vStokes(rr / 2, 100, 10) / vStokes(rr, 100, 10)], data: {rr}}; },
      vel: r => { const rr = elige(r, [5, 10, 20]), ro = elige(r, [850, 900, 920]), rc = elige(r, [1000, 1010]), eta = elige(r, [10, 50, 100]), dr = rc - ro, x = vStokes(rr, dr, eta);
        return {tipo: 'num', ok: x, tolRel: 0.02, unidad: 'µm/s', a: [rr, ro, rc, eta], solA: [rr, ro, rc, eta, dr, nfr(x, x < 1 ? 3 : 2)], numeros: [x], data: {rr, ro, rc, eta, dr}}; },
      tiempo: r => { const v = elige(r, [0.5, 1, 2, 5, 10]), mm = elige(r, [10, 20, 50]), x = tCremaH(v, mm);
        return {tipo: 'num', ok: x, tolRel: 0.02, unidad: 'h', a: [num2(v), mm], solA: [num2(v), mm, nfr(x, 1)], numeros: [x], data: {v, mm}}; },
      eta: r => { const rr = elige(r, [2, 5, 10]), dr = elige(r, [50, 100, 150]), v = elige(r, [0.01, 0.02, 0.05, 0.1]), x = etaMin(rr, dr, v);
        return {tipo: 'num', ok: x, tolRel: 0.02, unidad: 'mPa·s', a: [rr, dr, num2(v)], solA: [rr, dr, num2(v), nfr(x, x < 10 ? 2 : 1)], numeros: [x], data: {rr, dr, v}}; },
      factor: r => { const k = elige(r, [2, 3, 4]), m = elige(r, [1, 2, 5]), x = factorStokes(k, m);
        return {tipo: 'num', ok: x, tolAbs: 0, unidad: '', a: [k, m], solA: [k, m, k * k, x], numeros: [x], data: {k, m}}; }
    };
  })(),

  /* ── 5 · reología ── */
  reologia: (() => {
    const O = LABS.reologia.op;
    return {
      pre: r => { const n = elige(r, [0.3, 0.4, 0.5, 0.6, 0.7]), f = factorDecada(n);
        return {tipo: 'om', ...om(r, O.menos10, [O.sube, O.igual, O.d10]), a: [num2(n)], solA: [num2(n), nfr(f, 2)], clave: [O.menos10], numeros: [f], data: {n}}; },
      visc: r => { const K = elige(r, [20, 50, 100, 200]), n = elige(r, [0.3, 0.4, 0.5, 0.6]), g = elige(r, [1, 10, 100]), x = potEta(K, n, g);
        return {tipo: 'num', ok: x, tolRel: 0.02, unidad: 'Pa·s', a: [K, num2(n), g], solA: [K, num2(n), g, nfr(x, 2)], numeros: [x], data: {K, n, g}}; },
      indice: r => { const e1 = elige(r, [40, 80, 100, 200]), rho = elige(r, [0.5, 0.2, 0.1, 0.25]), g1 = elige(r, [1, 10]), gr = elige(r, [10, 100]), e2 = e1 * rho, g2 = g1 * gr, x = indiceN(e1, g1, e2, g2);
        return {tipo: 'num', ok: x, tolAbs: 0.02, unidad: '', a: [e1, g1, num2(e2), g2], solA: [e1, g1, num2(e2), g2, nfr(x, 2)], numeros: [x], data: {e1, g1, e2, g2}}; },
      razon: r => { const n = elige(r, [0.3, 0.4, 0.5, 0.6]), g1 = elige(r, [1, 10]), g2 = elige(r, [100, 1000]), x = razonEta(n, g1, g2);
        return {tipo: 'num', ok: x, tolRel: 0.02, unidad: '', a: [num2(n), g1, g2], solA: [num2(n), g1, g2, nfr(x, 1)], numeros: [x], data: {n, g1, g2}}; },
      esf: r => { const K = elige(r, [20, 50, 100]), n = elige(r, [0.3, 0.4, 0.5, 0.6]), g = elige(r, [1, 10, 100]), x = potSigma(K, n, g);
        return {tipo: 'num', ok: x, tolRel: 0.02, unidad: 'Pa', a: [K, num2(n), g], solA: [K, num2(n), g, nfr(x, 1)], numeros: [x], data: {K, n, g}}; }
    };
  })(),

  /* ── 6 · SPF ── */
  solar: (() => {
    const O = LABS.solar.op;
    return {
      pre: r => { const s1 = elige(r, [10, 15, 25]), s2 = 2 * s1;
        return {tipo: 'om', ...om(r, O.mitad, [O.cuarto, O.igual, O.dup]), a: [s1, s2], solA: [s1, s2, nfr(spfPasa(s1), 1), nfr(spfPasa(s2), 1), nfr(spfBloq(s1), 1), nfr(spfBloq(s2), 1)], clave: [O.mitad], numeros: [spfPasa(s2) / spfPasa(s1)], data: {s1, s2}}; },
      bloq: r => { const spf = elige(r, [6, 10, 15, 20, 30, 50]), x = spfBloq(spf);
        return {tipo: 'num', ok: x, tolAbs: 0.2, unidad: '%', a: [spf], solA: [spf, nfr(x, 1)], numeros: [x], data: {spf}}; },
      pasa: r => { const spf = elige(r, [6, 10, 15, 20, 30, 50]), x = spfPasa(spf);
        return {tipo: 'num', ok: x, tolAbs: 0.1, unidad: '%', a: [spf], solA: [spf, nfr(x, 1)], numeros: [x], data: {spf}}; },
      tiempo: r => { const t0 = elige(r, [10, 15, 20, 30]), spf = elige(r, [15, 30, 50]), x = minTeorico(t0, spf);
        return {tipo: 'num', ok: x, tolAbs: 0, unidad: 'min', a: [t0, spf], solA: [t0, spf, x], numeros: [x], data: {t0, spf}}; },
      masa: r => { const area = elige(r, [100, 250, 500, 1000, 2000]), x = masaSolarG(area);
        return {tipo: 'num', ok: x, tolAbs: 0.005, unidad: 'g', a: [area], solA: [area, 2 * area, nfr(x, 2)], numeros: [x], data: {area}}; }
    };
  })()
};

/* reto completo a partir de laboratorio, plantilla y semilla */
function nuevoReto(lab, pl, seed) {
  const s = seed >>> 0, g = GEN[lab][pl](prng(s), s);
  return {id: `${lab}.${pl}#${s}`, lab, pl, seed: s, pre: pl === 'pre', tema: g.tema || TEMA_PL[lab][pl], tipo: g.tipo, a: g.a || [], opc: g.opc, ok: g.ok,
    tolAbs: g.tolAbs, tolRel: g.tolRel, unidad: g.unidad || '', pares: g.pares, orden: g.orden, pistaA: g.pistaA || g.a || [], solA: g.solA || g.a || [],
    clave: g.clave || [], numeros: g.numeros || [], data: g.data || {}};
}
/* corrección: el código decide; devuelve si es correcta y la puntuación con la penalización del programa (para el simulacro) */
function corrige(reto, resp) { const p = puntuaItem(reto, resp); return {ok: p === 1, p}; }

/* siguiente plantilla dentro de un laboratorio: primero las que tocan repaso (Leitner), luego la caja más baja y la más antigua;
   nunca la misma dos veces seguidas (práctica intercalada). Devuelve también el motivo, para enseñarlo. */
function eligePlantilla(lab, cajas, ultima, ahora = Date.now()) {
  const pls = PLANTILLAS[lab], est = pls.map((pl, i) => { const c = cajas[lab + '.' + pl]; return {pl, i, nueva: !c, toca: tocaRepasar(c, ahora), caja: c ? c.caja : 0, ts: c ? c.ts : 0}; });
  const cand = est.filter(e => e.pl !== ultima || pls.length === 1);
  cand.sort((a, b) => (b.toca - a.toca) || (a.caja - b.caja) || (a.ts - b.ts) || (a.i - b.i));
  const e = cand[0]; return {pl: e.pl, motivo: e.nueva ? 'nueva' : e.toca ? 'toca_repaso' : 'menor_caja'};
}
/* repasos pendientes en todos los laboratorios (plantillas ya vistas a las que les toca según su caja) */
const pendientesRepaso = (cajas, ahora = Date.now()) => Object.keys(cajas).filter(k => tocaRepasar(cajas[k], ahora)).sort((a, b) => cajas[a].caja - cajas[b].caja || cajas[a].ts - cajas[b].ts);

/* pre/post por laboratorio: pre = reto de predicción; post = primeros 3 retos de práctica. Solo cuentan los laboratorios con los dos. */
function prePost(labs) {
  const pares = Object.keys(labs || {}).map(k => labs[k]).filter(l => l && l.pre && l.post && l.post.length).map(l => ({pre: l.pre.ok ? 1 : 0, post: media(l.post.slice(0, 3).map(x => x.ok ? 1 : 0))}));
  if (!pares.length) return {n: 0, pre: null, post: null, g: null};
  const pre = media(pares.map(x => x.pre)), post = media(pares.map(x => x.post));
  return {n: pares.length, pre: redondea(pre * 100, 0), post: redondea(post * 100, 0), g: gananciaNorm(pre * 100, post * 100, 100)};
}

/* ── registro exportado y panel del profesorado ── */
const ESQUEMA = 'umh8704-registro';
const DICCIONARIO = [
  ['esquema', 'texto', 'Siempre «umh8704-registro»'], ['version', 'entero', 'Versión del formato'], ['app', 'texto', 'Identificador de la app (umh8704)'],
  ['pid', 'texto', 'Seudónimo aleatorio creado en el navegador; no identifica a la persona'], ['dia', 'fecha', 'Día de la exportación (AAAA-MM-DD), sin hora'], ['idioma', 'texto', 'Idioma de la interfaz (es, en, pt)'],
  ['eventos[].t', 'entero', 'Segundos desde el primer evento registrado'], ['eventos[].v', 'texto', 'Tipo: respuesta, pista, solucion, tutor, explicacion, experimento'],
  ['eventos[].lab', 'texto', 'Laboratorio (hlb, lote, ph, stokes, reologia, solar)'], ['eventos[].pl', 'texto', 'Plantilla del reto (pre = predicción)'],
  ['eventos[].tema', 'texto', 'Tema del programa (A1, A2, A3, B1, B2, B3)'], ['eventos[].ok', 'lógico', 'Respuesta correcta (solo en «respuesta»)'], ['eventos[].pre', 'lógico', 'Es el reto de predicción (pre-test)'],
  ['eventos[].ms', 'entero', 'Milisegundos desde que se mostró el reto hasta la respuesta'], ['eventos[].pistas', 'entero', 'Pistas vistas antes de responder'],
  ['eventos[].conf', 'entero', 'Confianza declarada en la predicción (1 = poca, 3 = mucha)'], ['eventos[].conceptos', 'entero', 'Conceptos clave detectados en la explicación (no se exporta el texto salvo que la persona lo marque)'],
  ['eventos[].texto', 'texto', 'Solo si la persona lo autoriza: texto de su explicación'], ['resumen.pre', 'número', '% de acierto en las predicciones (laboratorios con pre y post)'],
  ['resumen.post', 'número', '% de acierto en los 3 primeros retos de práctica de esos laboratorios'], ['resumen.g', 'número', 'Ganancia normalizada de Hake: (post − pre) / (100 − pre)'],
  ['resumen.dominio', 'objeto', 'Probabilidad de dominio (BKT con olvido) por tema al exportar']
];
function validaRegistro(j) { return !!(j && j.esquema === ESQUEMA && Array.isArray(j.eventos) && typeof j.pid === 'string'); }
const pearson = (x, y) => { const n = x.length; if (n < 3) return null; const mx = media(x), my = media(y); let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sx && sy ? redondea(sxy / Math.sqrt(sx * sy), 2) : null; };
/* agrega los registros de varios estudiantes: dificultad (p) y discriminación (correlación ítem-resto) por plantilla, dominio por tema y propuestas */
function agrega(regs) {
  const ok = regs.filter(validaRegistro), por = {}, est = [];
  ok.forEach(j => { const resp = j.eventos.filter(e => e.v === 'respuesta'), m = {}; resp.forEach(e => { const k = e.lab + '.' + e.pl; (m[k] = m[k] || []).push(e.ok ? 1 : 0); }); est.push({m, todos: resp.map(e => e.ok ? 1 : 0)}); });
  const claves = [...new Set(est.flatMap(e => Object.keys(e.m)))].sort();
  claves.forEach(k => {
    const con = est.filter(e => e.m[k]), it = con.map(e => media(e.m[k])), resto = con.map(e => { const o = Object.keys(e.m).filter(x => x !== k).flatMap(x => e.m[x]); return o.length ? media(o) : null; });
    const v = it.map((x, i) => [x, resto[i]]).filter(x => x[1] !== null);
    por[k] = {n: con.length, intentos: con.reduce((s, e) => s + e.m[k].length, 0), p: con.length ? redondea(media(it), 2) : null, disc: pearson(v.map(x => x[0]), v.map(x => x[1]))};
  });
  const res = ok.map(j => j.resumen || {}), num = a => a.filter(x => typeof x === 'number');
  const dom = {}; ok.forEach(j => Object.entries((j.resumen || {}).dominio || {}).forEach(([t, p]) => (dom[t] = dom[t] || []).push(p)));
  const domM = {}; Object.keys(dom).sort().forEach(t => domM[t] = redondea(media(dom[t]), 2));
  const propuestas = [];
  Object.entries(por).forEach(([k, x]) => {
    if (x.n >= 3 && x.p !== null && x.p < 0.3) propuestas.push({tipo: 'dificil', k, v: x.p});
    if (x.n >= 5 && x.p !== null && x.p > 0.95) propuestas.push({tipo: 'facil', k, v: x.p});
    if (x.n >= 5 && x.disc !== null && x.disc < 0.1) propuestas.push({tipo: 'discrimina', k, v: x.disc});
  });
  Object.entries(domM).forEach(([t, p]) => { if (dom[t].length >= 3 && p < 0.4) propuestas.push({tipo: 'tema', k: t, v: p}); });
  const pre = num(res.map(x => x.pre)), post = num(res.map(x => x.post)), g = num(res.map(x => x.g));
  return {n: ok.length, descartados: regs.length - ok.length, pre: pre.length ? redondea(media(pre), 1) : null, post: post.length ? redondea(media(post), 1) : null,
    g: g.length ? redondea(media(g), 2) : null, nG: g.length, items: por, dominio: domM, propuestas};
}

/* ¿un labs.json cargado por el profesorado tiene la misma forma que el original? (mismas claves y textos en los tres idiomas) */
function validaLabs(nuevo, base = LABS) {
  const errores = [];
  const recorre = (a, b, ruta) => {
    if (errores.length > 20) return;
    if (b && typeof b === 'object' && !Array.isArray(b) && 'es' in b && typeof b.es === 'string') {
      ['es', 'en', 'pt'].forEach(l => { if (!a || typeof a[l] !== 'string' || !a[l].trim()) errores.push(ruta + '.' + l); });
      const hu = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join();
      if (a && ['es', 'en', 'pt'].some(l => typeof a[l] === 'string' && a[l].trim() && hu(a[l]) !== hu(b.es))) errores.push(ruta + ' {n}'); return;
    }
    if (Array.isArray(b)) { if (!Array.isArray(a) || a.length !== b.length) { errores.push(ruta + '[]'); return; } b.forEach((x, i) => recorre(a[i], x, ruta + '[' + i + ']')); return; }
    if (b && typeof b === 'object') { if (!a || typeof a !== 'object') { errores.push(ruta); return; } Object.keys(b).forEach(k => recorre(a[k], b[k], ruta ? ruta + '.' + k : k)); return; }
    if (typeof a !== typeof b) errores.push(ruta);
  };
  recorre(nuevo, base, ''); return errores;
}

if (typeof module !== 'undefined') module.exports = {hashStr, mezcla, om, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, ESQUEMA, DICCIONARIO, validaRegistro, agrega, validaLabs, pearson};
