/* Moteur du jeu : économie, événements, chutes, dynasties. Aucun affichage ici. */
const EV = {};
STORY.split(/\n@/).forEach(b => {
  const L = b.trim().replace(/^@/, '').split('\n'); if (!L[0]) return;
  const [id, ...op] = L[0].split('|').map(s => s.trim()), o = { id, a: [0, 8], ch: [] };
  for (const s of op) { const [k, v] = s.split('='); if (k === 'c') o.c = 1; else if (k === 'a') { const [x, y] = v.split('-').map(Number); o.a = [x, y ?? x]; } else o[k] = v; }
  const tx = []; for (const l of L.slice(1)) {
    if (l[0] !== '>') { tx.push(l); continue; }
    let [lab, eff, res = ''] = l.slice(1).split('::').map(s => s.trim()); const parts = l.slice(1).split('::').map(s => s.trim()); const c = {};
    const m = lab.match(/\?(\d+)$/); if (m) { c.p = +m[1]; lab = lab.slice(0, m.index).trim(); }
    c.l = lab; c.e = eff;
    if (c.p) { const [t1, e2] = (parts[2] || '').split('//').map(s => s.trim()); c.t = t1; c.e2 = e2; c.t2 = parts[3] || ''; } else c.t = res;
    o.ch.push(c);
  } o.txt = tx.join(' '); EV[id] = o;
});
const VX = Object.fromEntries(VOIES.map(v => [v.id, v]));

const E = (() => {
  const N = BIZ.length, G = 1.13, RAT = 10;
  const c0 = i => 4 * Math.pow(RAT, i) * (i > 9 ? Math.pow(1.05, i - 9) : 1);
  const r0 = i => c0(i) / (9 * Math.pow(1.18, i));
  const STEPS = [10, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500, 600, 700, 800, 900, 1000];
  let S, R = Math.random, on = {};
  const fresh = (k = {}) => ({ v: 1, nom: '', look: { sk: 1, h: 1, hc: '#3a2a22' }, cash: 4, tot: 0, inf: 0, pop: 50, sus: 0, rung: 0, deg: 0, lv: Array(N).fill(0), mg: Array(N).fill(0), voies: [], tr: [], fl: {}, laws: [], mul: 1, cq: 0, cqM: 1, debts: [], rel: {}, seen: {}, seq: [], dn: 0, dr: 0, duelW: -1, log: [], dig: null, forced: null, aff: null, lastGen: '', law: 6, dec: {}, terr: null, gen: 1, uni: 0, her: 0, herT: 0, tal: {}, ever: {}, voE: {}, ach: {}, fins: {}, st: { taps: 0, dos: 0, conq: 0, duels: 0, falls: {}, gold: 0, time: 0 }, last: Date.now(), buy: 1, tuto: 0, opt: { snd: 1, mus: 0 }, best: 0, chron: [], ...k });
  const act = () => Math.min(8, S.rung / 5 | 0);
  let mc = null; const dirty = () => { mc = null; };
  function mods() {
    if (mc) return mc; const m = { inc: 1, tap: 1, inf: 1, popg: 1, risk: 1, cost: 1, conq: 0, duel: 0 };
    const ap = f => { for (const k in f) if (k === 'conq' || k === 'duel') m[k] += f[k]; else m[k] *= f[k]; };
    S.voies.forEach(v => ap(VX[v].fx)); S.laws.forEach(l => ap(LOIS[l][2])); S.tr.forEach(t => ap(TRACES[t][2])); ap(UNIVERS[S.uni ? 1 + (S.uni - 1) % (UNIVERS.length - 1) : 0][2]);
    const T = S.tal; m.tap *= 1 + .2 * (T.sang || 0); m.inf *= 1 + .15 * (T.nom || 0); m.inc *= 1 + .25 * (T.cassette || 0); m.risk *= Math.pow(.93, T.avocat || 0); m.duel += T.verbe || 0;
    m.inc *= (1 + .06 * S.herT) * (1 + .01 * Object.keys(S.ach).length) * (1 + .04 * Object.keys(S.voE).length) * S.mul * S.cqM * Math.pow(1.6, S.deg) * Math.pow(3, S.uni); m.conq += S.fl.cq || 0; m.cost = Math.max(.4, m.cost);
    return mc = m;
  }
  const mile = n => { let k = 0; for (const s of STEPS) if (n >= s) k++; return Math.pow(2, k); };
  const nextM = n => STEPS.find(s => s > n) || Math.ceil((n + 1) / 100) * 100;
  const popF = () => .5 + S.pop / 100;
  const perCycle = i => S.lv[i] * r0(i) * BIZ[i].t * mile(S.lv[i]) * mods().inc * popF() * (S.ferT > 0 ? 3 : 1);
  const rate = i => perCycle(i) / BIZ[i].t;
  const ips = all => { let s = 0; for (let i = 0; i < N; i++) if (S.lv[i] && (all || S.mg[i])) s += rate(i); return s; };
  const ref = () => Math.max(ips(true) / (S.ferT > 0 ? 3 : 1), c0(Math.min(N - 1, S.rung)) * .012, .4);
  const levy = () => Math.min(.6, S.debts.reduce((s, d) => s + d.p, 0));
  const cost = (i, n = 1) => c0(i) * Math.pow(G, S.lv[i]) * (Math.pow(G, n) - 1) / (G - 1) * mods().cost;
  const maxN = i => Math.max(0, Math.floor(Math.log(S.cash * (G - 1) / (c0(i) * Math.pow(G, S.lv[i]) * mods().cost) + 1) / Math.log(G)));
  const nBuy = i => S.buy === 'max' ? Math.max(1, maxN(i)) : S.buy === 'pal' ? nextM(S.lv[i]) - S.lv[i] : S.buy;
  const mgCost = i => c0(i) * 9 * mods().cost;
  const open = i => i <= S.rung;
  const U = () => 1 + .6 * (S.rung + S.deg * 2);
  function earn(x, raw) { if (x > 0 && !raw && S.debts.length) { const q = x * levy(); let left = q; for (const d of S.debts) { const p = Math.min(d.a, q * d.p / Math.max(levy(), .01)); d.a -= p; left -= p; } x -= q - Math.max(0, left); const n = S.debts.length; S.debts = S.debts.filter(d => d.a > ref() * .5); if (S.debts.length < n) emit('toast', 'Une dette est remboursée. Tu respires.', 'good'); } S.cash += x; if (x > 0) S.tot += x; }
  const emit = (k, ...a) => { on[k] && on[k](...a); };
  const run = Array(N).fill(-1);
  function tick(dt) {
    S.st.time += dt; let g = 0;
    if (S.ferT > 0) { S.ferT -= dt; if (S.ferT <= 0) { S.ferT = 0; S.fer = 0; } } else S.fer = Math.max(0, (S.fer || 0) - dt * 6);
    const slow = S.dig || S.forced ? .5 : 1;
    for (let i = 0; i < N; i++) { if (!S.lv[i]) continue; if (S.mg[i] && run[i] < 0) run[i] = 0; if (run[i] >= 0) { run[i] += dt * slow; const t = BIZ[i].t; if (run[i] >= t) { const n = S.mg[i] ? Math.floor(run[i] / t) : 1; g += perCycle(i) * n; run[i] = S.mg[i] ? run[i] - n * t : -1; if (!S.mg[i]) emit('paid', i, perCycle(i)); } } }
    if (g) earn(g); S.inf += U() * mods().inf * dt * .035; return g;
  }
  const start = i => { if (S.lv[i] && run[i] < 0) { run[i] = 0; return 1; } };
  const tapV = () => (1 + ref() * .035) * mods().tap * (S.ferT > 0 ? 3 : 1);
  function tap() { S.st.taps++; const v = tapV(); earn(v); if (!(S.ferT > 0)) { S.fer = Math.min(100, (S.fer || 0) + 2.2); if (S.fer >= 100) { S.ferT = 12; emit('ferveur'); } } return v; }
  function buy(i, n = nBuy(i)) { if (!open(i)) return 0; const c = cost(i, n); if (S.cash < c) return 0; const b = mile(S.lv[i]); S.cash -= c; S.lv[i] += n; if (mile(S.lv[i]) > b) emit('mile', i, S.lv[i]); return n; }
  function hire(i) { const c = mgCost(i); if (S.mg[i] || !S.lv[i] || S.cash < c) return 0; S.cash -= c; S.mg[i] = 1; return 1; }

  /* ---- Conditions et effets ---- */
  const cond = s => !s || s.split('&').every(q => { q = q.trim(); const no = q[0] === '!'; if (no) q = q.slice(1); const m = q.match(/^n\.(\w+)([<>])(-?\d+)$/); const v = m ? (m[2] === '>' ? (S.rel[m[1]] || 0) > +m[3] : (S.rel[m[1]] || 0) < +m[3]) : S.voies.includes(q) || S.tr.includes(q) || !!S.fl[q]; return no ? !v : v; });
  const CRED = { karsk: 'République de Karsk', usurier: 'Le monsieur calme', cazals: 'Maître Cazals', orion: 'Trésor d’Orion', anciens: 'Les Anciens', banque: 'Ardoise en ville' };
  function debt(sec, who) { const a = sec * ref(), d = S.debts.find(x => x.w === who); if (d) d.a += a; else S.debts.push({ w: who, a, p: who === 'banque' ? .15 : .25, at: S.dn + 5 }); }
  function fx(str) {
    const out = []; if (!str) return out; const M = mods();
    for (const k of str.split(/\s+/)) {
      if (!k) continue; let m;
      if (m = k.match(/^a([+-]\d+)$/)) { let v = +m[1] * ref(); if (v < 0 && S.cash < -v) { const miss = -v - S.cash; S.cash = 0; debt(miss / ref(), 'banque'); out.push(['€', v], ['dette', miss]); } else { if (v > 0) earn(v, 1); else S.cash += v; out.push(['€', v]); } }
      else if (m = k.match(/^i([+-]\d+)$/)) { let v = +m[1] * U(); if (v > 0) v *= M.inf; S.inf = Math.max(0, S.inf + v); out.push(['inf', v]); }
      else if (m = k.match(/^p([+-]\d+)$/)) { let v = +m[1]; v = v > 0 ? v * Math.min(2, M.popg) : v / Math.min(1.6, Math.max(.7, M.popg)); const b = S.pop; S.pop = Math.max(0, Math.min(100, b + v)); out.push(['pop', S.pop - b || v]); }
      else if (m = k.match(/^s([+-]\d+)$/)) { let v = +m[1]; if (v > 0) v *= M.risk; const b = S.sus; S.sus = Math.max(0, Math.min(100, b + v)); out.push(['sus', S.sus - b || v]); }
      else if (m = k.match(/^s=(\d+)$/)) { out.push(['sus', +m[1] - S.sus]); S.sus = +m[1]; }
      else if (m = k.match(/^d\+(\d+)@(\w+)$/)) { debt(+m[1], m[2]); out.push(['dette', +m[1] * ref()]); }
      else if (k === 'd=0') { S.debts = []; out.push(['txt', 'Dettes effacées']); }
      else if (m = k.match(/^rb\+(\d+)$/)) { const d = S.debts.find(x => x.w === S.dcur) || S.debts[0]; if (d) { d.a *= 1 - m[1] / 100; if (d.a < ref()) S.debts = S.debts.filter(x => x !== d); } out.push(['txt', 'Dette réduite de ' + m[1] + ' %']); }
      else if (m = k.match(/^n\.(\w+)([+-]\d+)$/)) { S.rel[m[1]] = Math.max(-100, Math.min(100, (S.rel[m[1]] || 0) + +m[2])); out.push(['rel', m[1], +m[2]]); }
      else if (m = k.match(/^x([\d.]+)$/)) { S.mul *= +m[1]; dirty(); out.push(['txt', `Revenus ×${m[1].replace('.', ',')} pour de bon`]); }
      else if (m = k.match(/^b([+-]\d+)$/)) { let i = -1; for (let q = Math.min(N - 1, S.rung); q >= 0; q--) if (S.lv[q]) { i = q; break; } if (i >= 0) { S.lv[i] = Math.max(1, S.lv[i] + +m[1]); out.push(['txt', `${BIZ[i].n} : ${m[1]} niveaux`]); } }
      else if (m = k.match(/^r([+-]\d+)$/)) { const v = +m[1]; if (v < 0) { const lo = Math.max(1, S.rung + v); if (lo < S.rung) { S.rung = lo; S.dr = 0; out.push(['titre', RUNGS[lo]]); } } else if (v > 0 && S.rung < 43 && S.rung % 5 < 3) { S.rung += v; S.dr = 0; out.push(['titre', RUNGS[S.rung]]); } dirty(); }
      else if (m = k.match(/^conq\+(\d+)$/)) { S.fl.cq = (S.fl.cq || 0) + +m[1]; dirty(); }
      else if (m = k.match(/^\+(\w+)$/)) { if (TRACES[m[1]]) { if (!S.tr.includes(m[1])) { S.tr.push(m[1]); dirty(); out.push(['trace', m[1]]); } } else S.fl[m[1]] = 1; }
      else if (m = k.match(/^-(\w+)$/)) { if (S.tr.includes(m[1])) { S.tr = S.tr.filter(x => x !== m[1]); dirty(); out.push(['txt', 'Tu n’es plus : ' + TRACES[m[1]][0]]); } }
      else if (m = k.match(/^>>(.+)$/)) S.forced = m[1];
      else if (m = k.match(/^>(.+)$/)) { S.seq.push({ id: m[1], at: S.dn + 2 + (R() * 3 | 0) }); out.push(['suite']); }
      else if (m = k.match(/^dig\+(\d+)@(.+)$/)) S.dig = { n: 0, tot: +m[1], id: m[2], sc: act() > 5 ? 'cage' : S.lastSc || 'prison' };
      else if (m = k.match(/^aff=(\d)$/)) { if (S.aff) { S.aff.p = +m[1]; S.seq.push({ id: '*aff', at: S.dn + 2 }); out.push(['suite']); } }
      else if (m = k.match(/^aff\+/)) { if (S.aff) { S.seq.push({ id: '*aff', at: S.dn + 2 }); out.push(['suite']); } }
      else if (m = k.match(/^!(\w+)$/)) fallTo(m[1]);
    }
    return out;
  }
  const POOL = [['prison', 'faillite'], ['prison', 'scandale'], ['prison', 'scandale', 'faillite'], ['scandale', 'prison', 'revolution'], ['coup', 'revolution', 'tribunal'], ['coup', 'tribunal', 'revolution'], ['mutinerie', 'revolution'], ['mutinerie', 'capture'], ['schisme', 'capture']];
  function fallTo(k) { if (k === 'chute') { const l = POOL[act()]; k = l[R() * l.length | 0]; } S.forced = 'F.' + k; S.st.falls[k] = (S.st.falls[k] || 0) + 1; S.fellNow = 1; }

  /* ---- Choix du prochain dossier ---- */
  const famNow = () => { const v = S.voies[S.voies.length - 1]; return v ? v[0] : null; };
  function next() {
    const a = act();
    if (S.forced) { const id = S.forced; return wrap(EV[id]); }
    const q = S.seq.findIndex(x => x.at <= S.dn); if (q >= 0) { const { id } = S.seq.splice(q, 1)[0]; if (id === '*aff') { if (S.aff) return Gen.suite(S, R); } else if (EV[id]) return wrap(EV[id]); }
    const d = S.debts.find(x => x.at <= S.dn && EV['D.' + x.w]); if (d) { d.at = S.dn + 9; S.dcur = d.w; return wrap(EV['D.' + d.w]); }
    const pool = Object.values(EV).filter(e => !e.c && e.a[0] <= a && e.a[1] >= a && !S.seen[e.id] && cond(e.if));
    if (pool.length && R() < .74) { const w = pool.map(e => (S.ever[e.id] ? 1 : 3) * (e.if ? (VX[e.if] ? 3.5 : 4) : 1)); let t = R() * w.reduce((x, y) => x + y, 0); for (let i = 0; i < pool.length; i++) if ((t -= w[i]) <= 0) return wrap(pool[i]); }
    return Gen.make(S, a, R, famNow());
  }
  const wrap = e => ({ ...e, ch: e.ch.map(c => ({ ...c })), w: e.w });
  /* Applique un choix. Renvoie {ok, t, out, duel} */
  function choose(ev, c, forceOk) {
    if (ev.id) { S.seen[ev.id] = 1; S.ever[ev.id] = 1; }
    if (S.forced === ev.id) { S.forced = null; S.lastSc = ev.sc; }
    const isFall = ev.id && ev.id.startsWith('F.');
    if (c.e && c.e.startsWith('duel=')) { const [ok, ko, n] = c.e.slice(5).split(','); return { duel: { ok, ko, n } }; }
    S.dn++; S.dr++; S.st.dos++;
    const ok = c.p ? (forceOk ?? R() * 100 < c.p) : true, t = ok ? c.t : c.t2; S.fellNow = 0;
    const out = fx(ok ? c.e : c.e2);
    if (!isFall && !S.forced) { S.pop += (50 - S.pop) * .035; S.sus = Math.max(0, S.sus - 1.2); }
    if (isFall && !S.forced && S.sus > 45) S.sus = 40;
    if (!S.forced && S.sus >= 100) { fallTo('chute'); out.push(['txt', 'Le soupçon déborde']); }
    S.log.unshift({ g: S.gen, r: S.rung, t: ev.txt.slice(0, 90) + (ev.txt.length > 90 ? '…' : ''), c: c.l, o: ok ? 1 : 0, w: ev.w }); S.log.length = Math.min(60, S.log.length);
    dirty(); return { ok, t, out, fall: S.fellNow };
  }
  function duelEnd(win, ok, ko, name) { S.st.duels += win ? 1 : 0; S.dn++; S.dr++; const id = win ? ok : ko; if (id === '*ok') return { out: fx('p+12 i+7'), t: `${name} s’incline. La foule scande ton nom, à peu près correctement.` }; if (id === '*ko') return { out: fx('p-10 i-2'), t: `${name} l’emporte ce soir. Tu rentres à pied, et tu répètes tes réponses, trop tard.` }; if (id === '*rung') { if (win) S.duelW = S.rung; else fx('p-9'); return { rung: win }; } S.forced = id; return {}; }

  /* ---- Titres ---- */
  function goals() {
    const r = S.rung, L = []; const add = (k, t, c, m, f) => L.push({ k, t, c, m, f, ok: k === 'sus' ? c <= m : c >= m });
    if (r >= 44) { add('€', 'Offrande cosmique', S.cash, c0(44) * 40 * Math.pow(14, S.deg), 1); add('inf', 'Influence', S.inf, (50 + S.deg * 3) * U()); add('dos', 'Dossiers résolus à ce rang', S.dr, 5); return L; }
    add('€', ['Campagne', 'Campagne', 'Campagne', 'Campagne', 'Sacre', 'Traités', 'Flotte', 'Ambassades', 'Offrandes'][act()], S.cash, r === 0 ? 45 : c0(r + 1) * (r < 5 ? 2.4 : 4 + r * .35) * mods().cost, 1);
    add('inf', 'Influence', S.inf, r === 0 ? 5 : (11 + r * 1.5) * U());
    const q = r % 5; add('dos', 'Dossiers résolus', S.dr, r === 0 ? 1 : r < 3 ? 2 : r < 9 ? 3 : 4 + (r / 8 | 0));
    if (q === 0 || q === 3) add('lv', BIZ[r].n + ', niveau', S.lv[r], r === 0 ? 10 : 25);
    if (q === 1) add('pop', 'Popularité', Math.round(S.pop), Math.min(66, 52 + r / 3 | 0));
    if (q === 2 && r > 9) add('cq', 'Territoires conquis', S.cq, 1 + (r - 10) * .6 | 0);
    if (q === 2 && r < 9) add('lv', BIZ[r].n + ', niveau', S.lv[r], 25);
    if (q === 3) add('sus', 'Soupçon, au plus', Math.round(S.sus), 55);
    if (q === 4) { add('pop', 'Popularité', Math.round(S.pop), Math.min(64, 54 + r / 5 | 0)); add('duel', ACTS[act()].duel, S.duelW === r ? 1 : 0, 1); }
    return L;
  }
  function rise() {
    const g = goals(); if (!g.every(x => x.ok)) return 0; S.cash -= g[0].m; S.inf -= g[1].m; S.dr = 0; S.dec = {};
    if (S.rung >= 44) { S.deg++; S.her += 5 + S.deg; S.herT += 5 + S.deg; dirty(); return { deg: 1 }; }
    S.rung++; S.best = Math.max(S.best, S.rung); for (let i = 0; i < 5 * Math.min(9, S.tal.gerants || 0); i++) S.mg[i] = 1; dirty(); return { act: S.rung % 5 === 0 };
  }
  const needVoie = () => { const a = act(); if (S.voies.some(v => VX[v].a === a) || (a === 0 && S.rung < 1)) return null; let l = VOIES.filter(v => v.a === a && (!v.from || v.from.split(' ').some(f => S.voies.includes(f)))); return l; };
  const takeVoie = id => { S.voies.push(id); const n = !S.voE[id]; S.voE[id] = 1; dirty(); return n; };
  /* ---- Lois ---- */
  const lawDue = () => S.dn >= S.law && S.rung > 2; const lawDraw = () => { S.law = S.dn + 9; const l = LOIS.map((_, i) => i).filter(i => !S.laws.slice(-12).includes(i)); const o = []; while (o.length < 3) o.push(l.splice(R() * l.length | 0, 1)[0]); return o; };
  const lawTake = i => { S.laws.push(i); dirty(); };
  /* ---- Décrets ---- */
  const DEC = [
    { id: 'meet', n: 'Grand meeting', d: 'Popularité +12', cost: 'i-3', eff: 'p+12' },
    { id: 'etouf', n: 'Étouffer une affaire', d: 'Soupçon −25', cost: 'i-4', eff: 's-25' },
    { id: 'appui', n: 'Acheter des appuis', d: 'Influence +4', cost: 'a-70', eff: 'i+4' },
    { id: 'noire', n: 'Caisse noire', d: 'Encaisse 80 s de revenus', cost: 's+11', eff: 'a+80' }
  ];
  const decK = id => Math.pow(1.22, S.dec[id] || 0);
  function decree(d) { const k = decK(d.id), [, t, v] = d.cost.match(/(\w)([+-]\d+)/); const c = Math.abs(+v) * k; if (t === 'i') { if (S.inf < c * U()) return 0; S.inf -= c * U(); } if (t === 'a') { if (S.cash < c * ref()) return 0; S.cash -= c * ref(); } if (t === 's') { if (S.sus + c > 99) return 0; S.sus += c * mods().risk; } S.dec[d.id] = (S.dec[d.id] || 0) + 1; return fx(d.eff); }
  const decCost = d => { const k = decK(d.id), [, t, v] = d.cost.match(/(\w)([+-]\d+)/), c = Math.abs(+v) * k; return t === 'i' ? { k: 'inf', v: c * U(), ok: S.inf >= c * U() } : t === 'a' ? { k: '€', v: c * ref(), ok: S.cash >= c * ref() } : { k: 'sus', v: c, ok: S.sus + c <= 99 }; };
  /* ---- Conquêtes ---- */
  const terr = () => S.terr || (S.terr = Gen.terr(act(), R() * 1e9 | 0));
  function odds() { const t = terr(), h = 6 + t.h + Math.min(24, S.cq * .28), b = mods().conq, m = t.m, cl = x => Math.max(8, Math.min(95, Math.round(x))); return [{ k: 'force', n: 'Par la force', p: cl(64 - h + b + (m.force || 0)), c: { k: '€', v: 30 * ref() } }, { k: 'commerce', n: 'Par le commerce', p: cl(74 - h + b * .4 + (m.commerce || 0)), c: { k: '€', v: 75 * ref() } }, { k: 'parole', n: 'Par la parole', p: cl(48 - h + b * .4 + S.pop * .3 + (m.parole || 0)), c: { k: 'inf', v: 3.5 * U() } }]; }
  function conquer(o) { if (o.c.k === '€') { if (S.cash < o.c.v) return null; S.cash -= o.c.v; } else { if (S.inf < o.c.v) return null; S.inf -= o.c.v; } const t = terr(), win = R() * 100 < o.p; if (win) { const g = 1 + .035 * (t.m.gain || 1); S.cqM *= g; S.cq++; S.st.conq++; S.terr = null; dirty(); const out = fx('i+' + 2); return { win, t, g, out }; } const out = fx(o.k === 'force' ? 'p-4 s+3' : o.k === 'commerce' ? 'p-1' : 'p-3'); t.h = Math.max(0, t.h - 6); return { win, t, out }; }
  /* ---- Dynastie ---- */
  const herGain = () => S.rung < 9 ? 0 : Math.floor(Math.pow(S.rung - 7, 1.35) * (1 + S.uni * .5) + S.deg * 3 + S.voies.filter(v => !S.lastVo?.includes(v)).length);
  function heir(big) {
    const g = herGain(); if (!g && !big) return 0; const k = S, uni = big ? S.uni + 1 : S.uni, extra = big ? 25 : 0;
    S = fresh({ nom: k.nom, look: { ...k.look }, gen: k.gen + 1, uni, her: k.her + g + extra, herT: k.herT + g + extra, tal: k.tal, ever: k.ever, voE: k.voE, ach: k.ach, fins: k.fins, st: k.st, opt: k.opt, best: k.best, tuto: 99, buy: k.buy, lastVo: k.voies, chron: [{ g: k.gen, n: k.nom, r: k.rung, d: k.deg, v: k.voies, t: k.tr, u: k.uni }, ...k.chron].slice(0, 40) });
    S.look.h = [0, 1, 2, 3, 4, 10, 11][R() * 7 | 0]; const q = 5 * (S.tal.magot || 0); for (let i = 0; i < q; i++) { S.lv[i % 5]++; } for (let i = 0; i < 5 * Math.min(9, S.tal.gerants || 0); i++) S.mg[i] = 1; run.fill(-1); dirty(); return g + extra;
  }
  const talCost = t => t.c * (1 + (S.tal[t.id] || 0)); const talBuy = t => { const c = talCost(t); if (S.her < c || (S.tal[t.id] || 0) >= t.max) return 0; S.her -= c; S.tal[t.id] = (S.tal[t.id] || 0) + 1; dirty(); return 1; };
  /* ---- Succès ---- */
  const ACH = []; const A = (id, n, d, f) => ACH.push({ id, n, d, f });
  [[1, 'Première marche'], [4, 'On te salue'], [9, 'Monsieur le maire'], [14, 'L’accent à l’Assemblée'], [19, 'Le grand bureau'], [24, 'Tête couronnée'], [29, 'Le globe sur la cheminée'], [34, 'Le Soleil et toi'], [39, 'Galaxie privée'], [44, 'Au-dessus, plus rien']].forEach(([r, n]) => A('r' + r, n, 'Devenir ' + RUNGS[r].toLowerCase(), () => S.rung >= r));
  [[100, 'Doigt chaud'], [1000, 'Doigt de fer'], [10000, 'Doigt divin']].forEach(([n, l]) => A('t' + n, l, n + ' touches', () => S.st.taps >= n));
  [[10, 'Bonne oreille'], [50, 'Main ferme'], [150, 'Cent cinquante problèmes'], [400, 'Bureau sans fin'], [1000, 'Mille et un dossiers']].forEach(([n, l]) => A('d' + n, l, n + ' dossiers résolus', () => S.st.dos >= n));
  [[1, 'Premier drapeau'], [10, 'La carte se colore'], [50, 'Géographe en chef'], [150, 'Plus de frontières']].forEach(([n, l]) => A('c' + n, l, n + ' conquêtes', () => S.st.conq >= n));
  [[1, 'Le dernier mot'], [10, 'Langue d’acier'], [40, 'Imbattable au micro']].forEach(([n, l]) => A('u' + n, l, n + ' duels gagnés', () => S.st.duels >= n));
  [['prison', 'Neuf mètres carrés'], ['faillite', 'Assis sur la chaise de l’huissier'], ['scandale', 'À la une'], ['coup', 'Des bottes dans l’escalier'], ['revolution', 'Un très bon tromboniste'], ['tribunal', 'Rond-point aggravé'], ['mutinerie', 'La cantine'], ['capture', 'Cage de questions'], ['schisme', 'Transparent sur les bords']].forEach(([k, l]) => A('f' + k, l, 'Tomber, et se relever : ' + k, () => S.st.falls[k] > 0));
  [[100, 'Enseigne connue'], [300, 'Monopole']].forEach(([n, l]) => A('l' + n, l, 'Une affaire au niveau ' + n, () => S.lv.some(x => x >= n)));
  [[5, 'Carrefours'], [15, 'Mille chemins'], [30, 'Cartographe du destin'], [VOIES.length, 'Toutes les vies']].forEach(([n, l]) => A('v' + n, l, n + ' voies explorées', () => Object.keys(S.voE).length >= n));
  A('g2', 'Tel père…', 'Fonder une dynastie', () => S.gen > 1); A('g5', 'Vieille famille', 'Cinq générations', () => S.gen > 4); A('uni', 'Et la lumière fut', 'Créer un univers', () => S.uni > 0); A('gold', 'Attrapé au vol', '10 valises volantes', () => S.st.gold >= 10); A('coeur', 'Quatre euros', 'Garder le cœur de Decazeville jusqu’au Palais', () => S.tr.includes('coeur') && S.rung >= 20); A('clean', 'Mains propres', 'Devenir président avec un soupçon nul', () => S.rung >= 19 && S.sus < 1);
  function checkAch() { const o = []; for (const a of ACH) if (!S.ach[a.id] && a.f()) { S.ach[a.id] = 1; o.push(a); } if (o.length) dirty(); return o; }
  function offline(sec) { sec = Math.min(sec, 12 * 3600); if (sec < 60) return 0; const g = ips(false) * sec * .5; if (g > 0) earn(g); return g; }
  /* Nombre de parcours possibles dans l'arbre */
  const paths = () => { const c = {}; let tot = 0; for (const v of VOIES) { c[v.id] = v.from ? v.from.split(' ').reduce((s, f) => s + c[f], 0) : 1; if (v.a === 8) tot += c[v.id]; } return tot; };
  return { get S() { return S; }, set S(x) { S = x; dirty(); run.fill(-1); }, set R(f) { R = f; }, get R() { return R; }, on, fresh, act, mods, dirty, mile, nextM, perCycle, rate, ips, ref, cost, nBuy, maxN, mgCost, open, U, tick, run, start, tapV, tap, buy, hire, fx, cond, CRED, next, choose, duelEnd, goals, rise, needVoie, takeVoie, lawDue, lawDraw, lawTake, DEC, decree, decCost, terr, odds, conquer, herGain, heir, talCost, talBuy, ACH, checkAch, offline, paths, levy, c0, famNow, fallTo, earn, debt };
})();
