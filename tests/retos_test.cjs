/* Pruebas de los retos (generación y corrección por código), de las láminas y del panel del profesorado:  node tests/retos_test.cjs
   Carga curriculum.js, labs.js, nucleo.js y retos.js en un mismo contexto, como hace el navegador. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = ['curriculum.js', 'labs.js', 'nucleo.js', 'retos.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n;\n');
const ctx = vm.createContext({module: {exports: {}}, Math, Number, String, JSON, Object, Array, Set, Date, isFinite, Infinity, NaN, parseFloat, Error});
vm.runInContext(src + '\n;globalThis.X = {LABS, MISIONES, TEMAS, RA, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, agrega, validaLabs, validaRegistro, DICCIONARIO, ESQUEMA, hlbMezcla, fracAlta, gramosAlta, hlbOtro,   masaPct, aguaCsp, volStock, mgPpm, ppmDePct,   phTampon, ratioBA, pctNoIon, phMaxNoIon,   G_STOKES, vStokes, tCremaH, etaMin, factorStokes,   potEta, potSigma, indiceN, razonEta, factorDecada,   spfPasa, spfBloq, minTeorico, masaSolarG, };', ctx);
const X = ctx.X;
let fallos = 0;
const ok = (c, m) => { if (!c) { fallos++; console.log('✕', m); } else console.log('✓', m); };

/* rellena una plantilla como lo hará la interfaz (para comprobar que no quedan huecos sin rellenar) */
const rt = (x, l) => x === null || x === undefined ? '' : typeof x === 'number' ? String(x) : typeof x === 'string' ? x : Array.isArray(x) ? x.map(y => rt(y, l)).join(' · ')
  : x.j ? x.j.map(y => rt(y, l)).join('; ') : x.t ? fill(x.t[l], x.a, l) : x[l] !== undefined ? x[l] : JSON.stringify(x);
const fill = (s, a, l) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);

const labs = Object.keys(X.PLANTILLAS);
ok(labs.length === 6 && labs.every(l => X.MISIONES.some(m => m.id === l)), '6 laboratorios, uno por misión');
const temas = new Set(X.TEMAS.map(t => t.id));
let estructura = true, huecos = [], deterministas = true, unica = true, correctaPasa = true, malaFalla = true, total = 0;
for (const lab of labs) for (const pl of ['pre', ...X.PLANTILLAS[lab]]) {
  const T = X.LABS[lab].retos[pl];
  if (!T || !T.enun || !T.sol || !Array.isArray(T.pistas) || !T.pistas.length) { estructura = false; console.log('  falta texto', lab, pl); continue; }
  for (let s = 1; s <= 150; s++) {
    total++;
    const r = X.nuevoReto(lab, pl, s * 7919);
    if (JSON.stringify(r) !== JSON.stringify(X.nuevoReto(lab, pl, s * 7919))) deterministas = false;
    if (!temas.has(r.tema)) { estructura = false; console.log('  tema desconocido', lab, pl, r.tema); }
    for (const l of ['es', 'en', 'pt']) {
      const textos = [fill(T.enun[l], r.a, l), fill(T.sol[l], r.solA, l), ...T.pistas.map(p => fill(p[l], r.pistaA, l)), ...(r.opc || []).map(o => rt(o, l))];
      textos.forEach(t => { if (/\{\d+\}|undefined|NaN|\[object/.test(t)) huecos.push(`${lab}.${pl} ${l}: ${t.slice(0, 90)}`); });
    }
    if (r.tipo === 'om') {
      const ops = r.opc.map(o => rt(o, 'es'));
      if (new Set(ops).size !== ops.length || r.ok < 0 || r.ok >= ops.length) { unica = false; console.log('  opciones repetidas o sin correcta', lab, pl, ops); }
      if (!X.corrige(r, r.ok).ok) correctaPasa = false;
      if (X.corrige(r, (r.ok + 1) % ops.length).ok) { malaFalla = false; console.log("  acepta mal om", lab, pl); }
    } else if (r.tipo === 'num') {
      if (!X.corrige(r, r.ok).ok || !X.corrige(r, String(r.ok).replace('.', ',')).ok) correctaPasa = false;
      if (X.corrige(r, r.ok + Math.max(Math.abs(r.ok), 1) * 0.6 + 1).ok) { malaFalla = false; console.log("  acepta mal", lab, pl, r.ok); }
    } else if (r.tipo === 'vf') { if (!X.corrige(r, r.ok).ok || X.corrige(r, !r.ok).ok) correctaPasa = false; }
    else if (r.tipo === 'pos') { if (!X.corrige(r, r.ok).ok || X.corrige(r, 'nada').ok) correctaPasa = false; }
    else if (r.tipo === 'emp') { if (!X.corrige(r, r.pares.map((_x, i) => i)).ok || X.corrige(r, [1, 0, 2, 3]).ok) correctaPasa = false; }
  }
}
ok(estructura, 'cada plantilla tiene enunciado, solución y pistas, y su tema existe');
ok(!huecos.length, `${total} retos × 3 idiomas sin huecos sin rellenar` + (huecos.length ? '\n   ' + huecos.slice(0, 6).join('\n   ') : ''));
ok(deterministas, 'misma semilla → mismo reto');
ok(unica, 'opción múltiple: opciones distintas y una correcta');
ok(correctaPasa, 'la respuesta correcta se acepta (también con coma decimal)');
ok(malaFalla, 'una respuesta incorrecta se rechaza');


/* verdades de dominio que el generador debe respetar */
const bucle = (n, f) => { for (let sd = 1; sd <= n; sd++) if (!f(sd)) return false; return true; };
const gen = (lab, pl, sd) => X.nuevoReto(lab, pl, sd);
const cerca = (a, b, t) => Math.abs(a - b) <= t;
/* 1 · hlb */
ok(bucle(150, sd => { const r = gen('hlb', 'pre', sd), d = r.data, a = X.hlbMezcla(60, d.hA, 40, d.hB), b = X.hlbMezcla(70, d.hA, 30, d.hB); return r.opc.length === 4 && new Set(r.opc.map(o => o.en)).size === 4 && r.opc[r.ok].en === 'It increases, without leaving the interval between both HLB values' && b > a && a > d.hB && b < d.hA; }), 'hlb: con más proporción del de HLB alto sube el HLB sin salir del intervalo');
ok(bucle(200, sd => { const r = gen('hlb', 'mezcla', sd), d = r.data; return cerca(r.ok, (d.mA * d.hA + d.mB * d.hB) / (d.mA + d.mB), 1e-12) && r.ok > d.hB && r.ok < d.hA; }) && bucle(200, sd => { const r = gen('hlb', 'fraccion', sd), d = r.data; return cerca(r.ok / 100 * d.hA + (1 - r.ok / 100) * d.hB, d.req, 1e-9) && r.ok > 0 && r.ok < 100; }), 'hlb: HLB de la mezcla y fracción que iguala el HLB requerido (ida y vuelta)');
ok(bucle(200, sd => { const r = gen('hlb', 'gramos', sd), d = r.data; return cerca(X.hlbMezcla(r.ok, d.hA, d.total - r.ok, d.hB), d.req, 1e-9) && r.ok > 0 && r.ok < d.total; }) && bucle(200, sd => { const r = gen('hlb', 'inverso', sd), d = r.data; return cerca(r.ok, d.hB, 0.06) && cerca(X.hlbMezcla(d.pct, d.hA, 100 - d.pct, r.ok), d.mix, 1e-9); }), 'hlb: gramos del emulsionante de HLB alto y HLB del otro componente');
/* 2 · lote */
ok(bucle(150, sd => { const r = gen('lote', 'pre', sd), d = r.data; return r.opc.length === 4 && new Set(r.opc.map(o => o.en)).size === 4 && r.opc[r.ok].en === 'It does not change: it is still the same percentage' && cerca(X.masaPct(d.pc, d.l2) / d.l2, X.masaPct(d.pc, d.l1) / d.l1, 1e-12); }), 'lote: al escalar el lote los porcentajes no cambian');
ok(bucle(200, sd => { const r = gen('lote', 'masa', sd), d = r.data; return cerca(r.ok, d.pc * d.lote / 100, 1e-12) && r.ok < d.lote; }) && bucle(200, sd => { const r = gen('lote', 'agua', sd), d = r.data, otros = X.masaPct(d.p1, d.lote) + X.masaPct(d.p2, d.lote) + X.masaPct(d.p3, d.lote); return cerca(r.ok + otros, d.lote, 1e-9) && r.ok > 0.4 * d.lote; }), 'lote: masa de un ingrediente y agua c.s.p. (la suma da el lote)');
ok(bucle(200, sd => { const r = gen('lote', 'stock', sd), d = r.data; return cerca(r.ok * d.c1, d.v * d.c2, 1e-9) && r.ok > 0 && r.ok <= d.v / 5; }) && bucle(200, sd => { const r = gen('lote', 'ppm', sd), d = r.data; return cerca(r.ok, d.ppm * d.g / 1000, 1e-12) && cerca(X.ppmDePct(1), 10000, 1e-9) && r.ok > 50; }), 'lote: volumen de disolución madre (C₁V₁ = C₂V₂) y miligramos por ppm');
/* 3 · ph */
ok(bucle(150, sd => { const r = gen('ph', 'pre', sd), d = r.data, c = X.pctNoIon(d.pKa, d.p1) / X.pctNoIon(d.pKa, d.p2); return r.opc.length === 4 && new Set(r.opc.map(o => o.en)).size === 4 && r.opc[r.ok].en === 'It falls about 10-fold' && c > 8.5 && c < 10 && cerca(d.p2 - d.p1, 1, 1e-9); }), 'ph: una unidad más de pH por encima del pKa divide la fracción no ionizada casi entre 10');
ok(bucle(200, sd => { const r = gen('ph', 'ph', sd), d = r.data; return cerca(r.ok, d.pKa + Math.log10(d.b / d.a), 1e-12) && cerca(X.ratioBA(d.pKa, r.ok), d.b / d.a, 1e-9); }) && bucle(200, sd => { const r = gen('ph', 'ratio', sd), d = r.data; return cerca(r.ok, 10 ** (d.pH - d.pKa), 1e-12) && cerca(X.phTampon(d.pKa, r.ok, 1), d.pH, 1e-9); }), 'ph: pH de un tampón y relación base/ácido (ida y vuelta)');
ok(bucle(200, sd => { const r = gen('ph', 'neutra', sd), d = r.data; return cerca(r.ok, 100 / (1 + 10 ** (d.pH - d.pKa)), 1e-9) && r.ok > 0.1 && r.ok < 90; }) && bucle(200, sd => { const r = gen('ph', 'phmax', sd), d = r.data; return cerca(X.pctNoIon(d.pKa, r.ok), d.pct, 1e-9) && r.ok > d.pKa - 1 && r.ok < d.pKa + 1; }), 'ph: porcentaje no ionizado y pH máximo para una fracción mínima (ida y vuelta)');
/* 4 · stokes */
ok(bucle(150, sd => { const r = gen('stokes', 'pre', sd), d = r.data; return r.opc.length === 4 && new Set(r.opc.map(o => o.en)).size === 4 && r.opc[r.ok].en === 'It falls to a quarter' && cerca(X.vStokes(d.rr / 2, 100, 10) * 4, X.vStokes(d.rr, 100, 10), 1e-9) && r.a[1] === d.rr / 2; }), 'stokes: con la mitad del radio la velocidad de cremado es una cuarta parte');
ok(bucle(200, sd => { const r = gen('stokes', 'vel', sd), d = r.data; return cerca(r.ok, 2 * (d.rr * 1e-6) ** 2 * (d.rc - d.ro) * 9.81 / (9 * d.eta * 1e-3) * 1e6, 1e-9) && r.ok > 0.02 && r.ok < 100 && d.dr === d.rc - d.ro; }) && bucle(200, sd => { const r = gen('stokes', 'tiempo', sd), d = r.data; return cerca(r.ok * 3600 * d.v, d.mm * 1000, 1e-6) && r.ok > 0.2 && r.ok < 2000; }), 'stokes: velocidad de cremado y tiempo en subir una altura');
ok(bucle(200, sd => { const r = gen('stokes', 'eta', sd), d = r.data; return cerca(X.vStokes(d.rr, d.dr, r.ok), d.v, 1e-9) && r.ok >= 1 && r.ok < 5000; }) && bucle(200, sd => { const r = gen('stokes', 'factor', sd), d = r.data; return cerca(X.vStokes(10, 100, 10) / X.vStokes(10 / d.k, 100, 10 * d.m), r.ok, 1e-9) && Number.isInteger(r.ok); }), 'stokes: viscosidad mínima (ida y vuelta con la velocidad) y factor combinado de radio y viscosidad');
/* 5 · reologia */
ok(bucle(150, sd => { const r = gen('reologia', 'pre', sd), d = r.data, f = X.potEta(50, d.n, 10) / X.potEta(50, d.n, 1); return r.opc.length === 4 && new Set(r.opc.map(o => o.en)).size === 4 && r.opc[r.ok].en === 'It falls, but by less than 10-fold' && f < 1 && f > 0.1 && cerca(f, 10 ** (d.n - 1), 1e-9); }), 'reologia: con n < 1 y cizalla 10 veces mayor la viscosidad baja, pero menos de 10 veces');
ok(bucle(200, sd => { const r = gen('reologia', 'visc', sd), d = r.data; return cerca(r.ok, d.K * d.g ** (d.n - 1), 1e-12) && cerca(r.ok * d.g, X.potSigma(d.K, d.n, d.g), 1e-9); }) && bucle(200, sd => { const r = gen('reologia', 'esf', sd), d = r.data; return cerca(r.ok, d.K * d.g ** d.n, 1e-12); }), 'reologia: viscosidad aparente y esfuerzo de cizalla (σ = η × γ̇)');
ok(bucle(200, sd => { const r = gen('reologia', 'indice', sd), d = r.data; return cerca(X.potEta(d.e1, r.ok, 1), d.e1, 1e-9) && cerca(d.e2 / d.e1, (d.g2 / d.g1) ** (r.ok - 1), 1e-9) && r.ok > 0 && r.ok < 1; }) && bucle(200, sd => { const r = gen('reologia', 'razon', sd), d = r.data; return cerca(r.ok, X.potEta(1, d.n, d.g1) / X.potEta(1, d.n, d.g2), 1e-9) && r.ok > 2; }), 'reologia: índice de flujo desde dos puntos y razón de viscosidades');
/* 6 · solar */
ok(bucle(150, sd => { const r = gen('solar', 'pre', sd), d = r.data; return r.opc.length === 4 && new Set(r.opc.map(o => o.en)).size === 4 && r.opc[r.ok].en === 'It is halved' && cerca(100 / d.s2, 50 / d.s1, 1e-12) && X.spfBloq(d.s2) - X.spfBloq(d.s1) <= 5; }), 'solar: con el doble de SPF pasa la mitad de radiación y lo bloqueado sube menos de 5 puntos');
ok(bucle(200, sd => { const r = gen('solar', 'bloq', sd), d = r.data; return cerca(r.ok + 100 / d.spf, 100, 1e-12) && r.ok > 80 && r.ok < 100; }) && bucle(200, sd => { const r = gen('solar', 'pasa', sd), d = r.data; return cerca(r.ok, 100 / d.spf, 1e-12) && r.ok > 1 && r.ok < 20; }), 'solar: porcentaje bloqueado y porcentaje que pasa suman 100');
ok(bucle(200, sd => { const r = gen('solar', 'tiempo', sd), d = r.data; return r.ok === d.t0 * d.spf && r.ok >= 150; }) && bucle(200, sd => { const r = gen('solar', 'masa', sd), d = r.data; return cerca(r.ok, 2 * d.area / 1000, 1e-12) && r.ok >= 0.2 && r.ok <= 4; }), 'solar: minutos teóricos y gramos para una superficie con 2 mg/cm²');
ok(Object.keys(X.PLANTILLAS).every(l => X.PLANTILLAS[l].length >= 4), 'cada laboratorio tiene al menos 4 plantillas de práctica');
ok(X.MISIONES.every(m => X.TEMA_PL[m.id].pre && m.temas.every(t => X.TEMAS.some(x => x.id === t))) && X.TEMAS.every(t => t.ra.every(a => X.RA.some(r => r.id === a))), 'currículo coherente: misiones, temas y objetivos existen');

/* ruta dentro del laboratorio (Leitner + intercalado) */
const ahora = Date.UTC(2026, 11, 15);
const e1 = X.eligePlantilla('hlb', {}, null, ahora); ok(e1.pl === 'mezcla' && e1.motivo === 'nueva', 'primera plantilla: la primera nueva');
const caj = {'hlb.mezcla': {caja: 3, ts: ahora}, 'hlb.fraccion': {caja: 1, ts: ahora - 2 * 864e5}};
ok(X.eligePlantilla('hlb', caj, 'fraccion', ahora).pl !== 'proy', 'intercalado: no repite la plantilla anterior');
ok(X.eligePlantilla('hlb', {'hlb.mezcla': {caja: 2, ts: ahora}, 'hlb.fraccion': {caja: 2, ts: ahora}, 'hlb.gramos': {caja: 2, ts: ahora}, 'hlb.inverso': {caja: 2, ts: ahora}, 'hlb.inverso': {caja: 1, ts: ahora - 3 * 864e5}}, 'mezcla', ahora).motivo === 'toca_repaso', 'Leitner: elige la que toca repasar');
ok(X.pendientesRepaso(caj, ahora).join() === 'hlb.fraccion', 'repasos pendientes');

/* pre/post y ganancia */
const pp = X.prePost({hlb: {pre: {ok: false}, post: [{ok: true}, {ok: true}, {ok: false}, {ok: false}]}, lote: {pre: {ok: true}, post: [{ok: true}]}, solar: {pre: {ok: false}}});
ok(pp.n === 2 && pp.pre === 50 && pp.post === 83 && pp.g === 0.67, `pre/post solo con laboratorios completos (pre ${pp.pre}, post ${pp.post}, g ${pp.g})`);

/* panel del profesorado: dificultad, discriminación y propuestas */
const reg = (pid, aciertos) => ({esquema: 'umh8704-registro', version: 1, pid, eventos: aciertos.map(([pl, o]) => ({v: 'respuesta', lab: 'hlb', pl, ok: o})), resumen: {pre: 50, post: 80, g: 0.6, dominio: {A1: 0.3, A2: 0.8}}});
const regs = [reg('a', [['mezcla', 1], ['fraccion', 1], ['gramos', 0]]), reg('b', [['mezcla', 1], ['fraccion', 0], ['gramos', 0]]), reg('c', [['mezcla', 0], ['fraccion', 0], ['gramos', 0]]), {basura: true}];
const ag = X.agrega(regs);
ok(ag.n === 3 && ag.descartados === 1, 'agregado: 3 registros válidos, 1 descartado');
ok(ag.items['hlb.gramos'].p === 0 && ag.items['hlb.mezcla'].p === 0.67, 'agregado: dificultad por plantilla');
ok(ag.propuestas.some(p => p.tipo === 'dificil' && p.k === 'hlb.gramos') && ag.propuestas.some(p => p.tipo === 'tema' && p.k === 'A1'), 'agregado: propone revisar el ítem difícil y el tema con dominio bajo');
ok(X.agrega([]).n === 0, 'agregado vacío');

/* labs.json del profesorado: validación */
const copia = JSON.parse(JSON.stringify(X.LABS));
ok(X.validaLabs(copia).length === 0, 'labs.json: la copia exacta es válida');
copia.hlb.retos.mezcla.enun.pt = ''; copia.lote.retos.masa.enun.en = 'No placeholders here';
const err = X.validaLabs(copia); ok(err.length === 2 && err.some(e => e.includes('mezcla.enun.pt')) && err.some(e => e.includes('{n}')), 'labs.json: detecta traducción vacía y huecos perdidos (' + err.join('; ') + ')');
ok(X.validaLabs({}).length > 0, 'labs.json: rechaza un fichero vacío');
ok(X.DICCIONARIO.length > 15, 'diccionario de datos');

console.log(fallos ? `\n${fallos} fallo(s)` : '\nTodo correcto'); process.exit(fallos ? 1 : 0);
