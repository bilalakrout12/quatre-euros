/* État, règles, histoires. Rien ne s'affiche ici. */
const EV = {};
STORY.split(/\n@/).forEach(b => {
  const L = b.trim().replace(/^@/, '').split('\n'); if (!L[0]) return;
  const [id, ...op] = L[0].split('|').map(s => s.trim()), o = { id, a: [0, 8], ch: [] };
  for (const s of op) { const [k, v] = s.split('='); if (k === 'c') o.c = 1; else if (k === 'a') { const [x, y] = v.split('-').map(Number); o.a = [x, y ?? x]; } else o[k] = v; }
  const tx = []; for (const l of L.slice(1)) {
    if (l[0] !== '>') { tx.push(l); continue; }
    const q = l.slice(1).split('::').map(s => s.trim()), c = {}; let lab = q[0]; const m = lab.match(/\?(\d+)$/); if (m) { c.p = +m[1]; lab = lab.slice(0, m.index).trim(); }
    c.l = lab; c.e = q[1] || ''; if (c.p) { const [t1, e2] = (q[2] || '').split('//').map(s => s.trim()); c.t = t1; c.e2 = e2; c.t2 = q[3] || ''; } else c.t = q[2] || ''; o.ch.push(c);
  } o.txt = tx.join(' '); EV[id] = o;
});
const VX = Object.fromEntries(VOIES.map(v => [v.id, v]));

/* Ce que les voies changent dans l'action. Le libellé est fabriqué depuis les vrais effets. */
const pct = v => (v >= 1 ? '+' : '−') + Math.round(Math.abs(v - 1) * 100) + ' %';
const fxLab = f => [f.inc && 'revenus ' + pct(Math.pow(f.inc, .5)), f.tap && 'tes coups ' + pct(Math.pow(f.tap, .6)), f.popg && 'popularité ' + pct(f.popg), f.inf && 'pouvoir ' + pct(f.inf) + ' plus vite', f.cost && 'coûts ' + pct(f.cost), f.risk && 'soupçon ' + pct(f.risk), f.conq && 'gardes +' + f.conq * 2 + ' %', f.duel && '+' + f.duel + ' cœur'].filter(Boolean).join(', ').replace(/ \+(\d+ %) plus vite/, ' +$1').replace(/^./, c => c.toUpperCase());
VOIES.forEach(v => v.l = fxLab(v.fx));

const POW = {
  r: { n: 'Manif', d: 'Huit manifestants chargent avec toi.' }, c: { n: 'Pluie d’or', d: 'Des pièces tombent du ciel et assomment tout.' }, o: { n: 'Fumigène', d: 'Invisible, et tes coups font le triple.' },
  v: { n: 'Grand plan', d: 'Tout est réparé, tout chantier est fini.' }, g: { n: 'La charge', d: 'Tu traverses l’écran et tout ce qui s’y trouve.' }, m: { n: 'Projecteurs', d: 'Les ennemis s’arrêtent pour te regarder.' },
  a: { n: 'Drones', d: 'Trois drones tirent pour toi.' }, h: { n: 'Bénédiction', d: 'Cœurs pleins, et intouchable un moment.' }, x: { n: 'Tentacules', d: 'Le sol s’ouvre sous tes ennemis.' }
};

/* Améliorations gagnées après chaque nuit. m: nombre d'exemplaires possibles */
const PERKS = [
  ['force', 'Bras de mineur', 'Tes coups font +25 % de dégâts', 6], ['vite', 'Souliers neufs', 'Tu cours 10 % plus vite', 4], ['coeur', 'Café de Mémé', '+1 cœur maximum', 5], ['cadence', 'Poignet souple', 'Tu frappes 15 % plus vite', 4],
  ['aimant', 'Poches profondes', 'Les pièces viennent de deux fois plus loin', 2], ['saut2', 'Ressort', 'Double saut', 1], ['choc', 'Talon lourd', 'Atterrir près d’un ennemi le blesse et l’étourdit', 3], ['racket', 'Droit de passage', 'Une pièce tous les 6 coups portés', 3],
  ['crit', 'Coup de sang', '+12 % de chances de coup double', 5], ['soif', 'Second souffle', 'Un cœur rendu tous les 12 ennemis battus', 2], ['murs', 'Béton armé', 'Murs 40 % plus solides', 4], ['garde', 'Tireurs d’élite', 'Les gardes font +30 % de dégâts', 5],
  ['recrue', 'Porte ouverte', 'Un habitant de plus arrive chaque matin', 3], ['prod', 'Heures sup', 'Les affaires rapportent +15 %', 6], ['rabais', 'Bon de réduction', 'Tout coûte 6 % de moins', 4], ['pouvoir', 'Charisme', 'Le pouvoir se charge 25 % plus vite', 4],
  ['onde', 'Coup de tonnerre', 'Le troisième coup envoie une onde au sol', 2], ['piece', 'Lance-monnaie', 'L’esquive laisse des pièces explosives', 1], ['zone', 'Allonge', 'Ta portée augmente de 20 %', 3], ['ouvrier', 'Cadence d’enfer', 'Les ouvriers bâtissent et réparent 40 % plus vite', 3],
  ['prime', 'Prime de risque', 'Les ennemis lâchent +1 pièce', 3], ['epine', 'Peau de cuir', 'Qui te frappe prend le coup en retour', 2], ['chance', 'Bonne étoile', '15 % de chances d’éviter un coup', 3], ['chien', 'Buzet le puma', 'Un puma te suit et mord tes ennemis', 2]
];
const PK = Object.fromEntries(PERKS.map(p => [p[0], p]));
/* Talents de dynastie */
const TAL = [
  ['bras', 'Sang de mineur', 'Dégâts +12 % par niveau', 10, 1], ['coeur', 'Gros cœur', '+1 cœur au départ', 5, 3], ['magot', 'Le magot sous le lit', '+6 pièces au départ de chaque lieu', 8, 2], ['amis', 'Un nom connu', '+1 habitant au départ de chaque lieu', 5, 3], ['prod', 'La cassette', 'Revenus +10 % par niveau', 15, 2], ['avocat', 'Avocat de famille', 'Soupçon −8 % par niveau', 6, 2], ['relance', 'Neuf vies', 'Une chute évitée par lieu', 2, 8], ['choix', 'Le flair', 'Une amélioration de plus au choix', 1, 10]
];

const ROLE = ['Matière première', 'Soins', 'Fête', 'Atelier', 'Trésor'];
const ROLD = ['Rapporte vite, un peu.', 'Soigne tout le monde aux alentours.', 'Attire de nouveaux habitants chaque matin.', 'Renforce tes coups et ceux des gardes.', 'Rapporte lentement, beaucoup.'];
const WW = 1800, LAY = { hq: 870, bell: 782, shop: [706, 742, 962], biz: [495, 620, 1056, 1182, 1306], wall: [410, 1392, 290, 1512], house: [350, 1452], camp: [130, 1680], stop: 1752, back: 48 };

const Core = (() => {
  let S = null;
  const town = () => ({ hq: 0, pay: {}, biz: [0, 0, 0, 0, 0].map(() => ({ lv: 0, hp: 1, st: 0, pr: 0 })), wall: [0, 0, 0, 0].map(() => ({ lv: 0, hp: 1, pr: 0 })), house: [{ lv: 0, pr: 0 }, { lv: 0, pr: 0 }], hqpr: 0, hqhp: 1, tool: [0, 0, 0], ouv: 0, cou: 0, gar: 0, cit: 0, err: 2, night: 0, chest: 0, boss: 0, seen: 0, relance: 0 });
  const fresh = k => ({ v: 2, nom: '', look: { sk: 1, h: 1, hc: '#3a2a22' }, a: 0, max: 0, coins: 0, hp: 0, pop: 50, sus: 0, pow: 0, voies: [], perks: {}, tr: [], fl: {}, rel: {}, seen: {}, seq: [], debts: [], mul: 1, day: 0, towns: Array.from({ length: 9 }, town), gen: 1, loop: 0, her: 0, herT: 0, tal: {}, voE: {}, fins: {}, tuto: 0, dif: 1, dm: {}, st: { kills: 0, nights: 0, coins: 0, boss: 0, falls: 0, esc: 0, time: 0 }, opt: { snd: 1, mus: 1 }, ...k });
  const dm = () => S.dm || {}, T = () => S.towns[S.a], pk = k => S.perks[k] || 0, tl = k => S.tal[k] || 0;
  let sc = null; const dirty = () => sc = null;
  function stats() {
    if (sc) return sc; const m = { inc: 1, tap: 1, inf: 1, popg: 1, risk: 1, cost: 1, conq: 0, duel: 0 }, ap = f => { for (const k in f) if (k === 'conq' || k === 'duel') m[k] += f[k]; else m[k] *= f[k]; };
    S.voies.forEach(v => ap(VX[v].fx)); S.tr.forEach(t => TRACES[t] && ap(TRACES[t][2])); const at = T().biz[3].lv;
    return sc = { dmg: (dm().force ? 1.5 : 1) * (2 + S.a * 1.15) * Math.pow(m.tap, .6) * (1 + .25 * pk('force')) * (1 + .12 * tl('bras')) * (1 + .22 * at) * (1 + S.loop * .5), hp: [6, 5, 4, 3][S.dif] + pk('coeur') + tl('coeur') + Math.min(3, m.duel), sp: 96 * (1 + .1 * pk('vite')), atk: 1 + .15 * pk('cadence'), reach: 30 * (1 + .2 * pk('zone')), mag: 30 * (1 + pk('aimant')), inc: Math.pow(m.inc, .5) * (1 + .15 * pk('prod')) * (1 + .1 * tl('prod')) * (1 + .02 * Object.keys(S.voE).length) * S.mul, cost: Math.max(.45, m.cost * Math.pow(.94, pk('rabais'))), popg: m.popg, risk: m.risk * Math.pow(.92, tl('avocat')), inf: m.inf * (1 + .25 * pk('pouvoir')), guard: (1.2 + S.a * .8) * (1 + m.conq * .02) * (1 + .3 * pk('garde')) * (1 + .2 * at) * (1 + S.loop * .5), wall: 1 + .4 * pk('murs'), ouv: 1 + .4 * pk('ouvrier') };
  }
  const AF = () => 1 + S.a * .24 + S.loop * .3, c = n => Math.max(1, Math.round(n * AF() * stats().cost * [.85, 1, 1.1, 1.2][S.dif] * (dm().rabais ? .5 : 1) * (dm().cher ? 1.5 : 1)));
  const cost = {
    hq: l => c([4, 14, 36, 80, 150][l] ?? 140), biz: (i, l) => c([3, 5, 6, 8, 10][i] * [1, 2.6, 5.6, 10.5][l]), wall: (i, l) => c([3, 8, 17, 32][l] * (i > 1 ? 1.4 : 1)), house: l => c([5, 12, 24][l]), tool: t => c([2, 3, 2][t] + [T().ouv, T().cou, T().gar][t] * 1.5), rec: () => 1
  };
  const cap = () => 4 + T().house[0].lv * 2 + T().house[1].lv * 2 + tl('amis') + (T().hq > 2 ? 2 : 0), folk = () => { const t = T(); return t.ouv + t.cou + t.gar + t.cit; };
  const RT = [12, 16, 18, 19, 20], CV = [1, 1, 1, 1, 2.4], prod = (i, staff) => T().biz[i].lv * CV[i] * (1 + staff * .5) * stats().inc * (dm().prod ? 2 : 1) / RT[i], stockMax = i => 3 + T().biz[i].lv * 4;
  const rung = () => S.a * 5 + Math.max(0, Math.min(4, T().hq - 1)) + (S.loop ? 0 : 0), title = () => T().boss && S.a === S.max && T().hq >= 5 ? RUNGS[Math.min(44, S.a * 5 + 4)] : RUNGS[rung()];
  const cond = s => !s || s.split('&').every(q => { q = q.trim(); const no = q[0] === '!'; if (no) q = q.slice(1); const v = S.voies.includes(q) || S.tr.includes(q) || !!S.fl[q]; return no ? !v : v; });
  const voieOpts = () => { const a = S.a; if (S.voies.some(v => VX[v].a === a)) return null; const l = VOIES.filter(v => v.a === a && (!v.from || v.from.split(' ').some(f => S.voies.includes(f)))); return l.length ? l : VOIES.filter(v => v.a === a); };
  const fam = () => { const v = S.voies[S.voies.length - 1]; return v ? v[0] : null; };
  const takeVoie = id => { S.voies.push(id); S.voE[id] = 1; dirty(); };
  const perkDraw = () => { const l = PERKS.filter(p => pk(p[0]) < p[3]), o = [], n = 3 + tl('choix'); while (o.length < n && l.length) o.push(l.splice(Math.random() * l.length | 0, 1)[0]); return o; };
  const takePerk = id => { S.perks[id] = pk(id) + 1; dirty(); };

  /* Effets des histoires traduits en jeu. Renvoie {out: [[classe, texte]], act: 'prison'|'coup'|..., duel} */
  const CRED = { karsk: 'Karsk', usurier: 'le monsieur calme', cazals: 'Maître Cazals', orion: 'Orion', anciens: 'les Anciens', banque: 'la banque' };
  const FALL = { prison: 'prison', scandale: 'prison', tribunal: 'prison', faillite: 'prison', capture: 'prison', coup: 'coup', revolution: 'coup', mutinerie: 'coup', schisme: 'coup' };
  const debt = (n, w) => { const d = S.debts.find(x => x.w === w); if (d) d.n += n; else S.debts.push({ w, n, t: 0 }); };
  const pop = v => { v = v > 0 ? v * Math.min(1.8, stats().popg) : v; const b = S.pop; S.pop = Math.max(0, Math.min(100, b + v)); return Math.round(S.pop - b); };
  const sus = v => { v = v > 0 ? v * stats().risk : v; const b = S.sus; S.sus = Math.max(0, Math.min(100, b + v)); return Math.round(S.sus - b); };
  function fx(str) {
    const o = [], r = { out: o, coins: 0, act: null }; if (!str) return r; const pc = n => n + (n > 1 ? ' pièces' : ' pièce');
    for (const k of str.split(/\s+/)) {
      if (!k) continue; let m;
      if (m = k.match(/^a([+-])(\d+)$/)) { const n = coinsOf(+m[2]); if (m[1] === '+') { r.coins += n; o.push(['or', '+' + pc(n)]); } else { const p = Math.min(S.coins, n); S.coins -= p; o.push(['r', '−' + pc(n)]); if (n - p > 3) { debt(n - p, 'banque'); o.push(['r', 'Le reste devient une dette']); } } }
      else if (m = k.match(/^i([+-]\d+)$/)) { const v = +m[1] * 5; S.pow = Math.max(0, Math.min(100, S.pow + v)); o.push([v > 0 ? 'v' : 'r', 'Pouvoir ' + (v > 0 ? '+' : '−') + Math.abs(v)]); }
      else if (m = k.match(/^p([+-]\d+)$/)) { const v = pop(+m[1]); if (v) o.push([v > 0 ? 'g' : 'r', 'Popularité ' + (v > 0 ? '+' : '−') + Math.abs(v)]); }
      else if (m = k.match(/^s([+-]\d+)$/)) { const v = sus(+m[1]); if (v) o.push([v > 0 ? 'r' : 'g', 'Soupçon ' + (v > 0 ? '+' : '−') + Math.abs(v)]); }
      else if (m = k.match(/^s=(\d+)$/)) S.sus = +m[1];
      else if (m = k.match(/^d\+(\d+)@(\w+)$/)) { const n = Math.round(+m[1] / 9); debt(n, m[2]); o.push(['r', `Dette de ${pc(n)} envers ${CRED[m[2]]}`]); }
      else if (k === 'd=0') S.debts = [];
      else if (m = k.match(/^n\.(\w+)([+-]\d+)$/)) { S.rel[m[1]] = Math.max(-100, Math.min(100, (S.rel[m[1]] || 0) + +m[2])); o.push([+m[2] > 0 ? 'g' : 'r', NPC[m[1]].n + (+m[2] > 0 ? ' t’apprécie' : ' t’en veut')]); }
      else if (m = k.match(/^x([\d.]+)$/)) { S.mul *= +m[1]; dirty(); o.push(['or', 'Revenus ' + pct(+m[1]) + ' pour de bon']); }
      else if (m = k.match(/^b([+-])(\d+)$/)) { const t = T(), l = t.biz.map((b, i) => i).filter(i => m[1] === '+' ? t.biz[i].lv > 0 && t.biz[i].lv < 4 && t.biz[i].lv < t.hq : t.biz[i].lv > 1); if (l.length) { const i = l[Math.random() * l.length | 0]; t.biz[i].lv = Math.max(1, Math.min(4, t.biz[i].lv + (m[1] === '+' ? 1 : -1))); dirty(); o.push([m[1] === '+' ? 'g' : 'r', BIZ[S.a * 5 + i].n + (m[1] === '+' ? ' s’agrandit' : ' perd un étage')]); } else if (m[1] === '+') { r.coins += 4; o.push(['or', '+4 pièces']); } }
      else if (m = k.match(/^r([+-]\d+)$/)) { const t = T(), v = +m[1]; if (v < 0 && t.hq > 1) { t.hq--; dirty(); o.push(['r', 'Ton QG perd un niveau']); } else if (v > 0 && t.hq < 5) { t.hq++; dirty(); o.push(['or', 'Ton QG gagne un niveau']); } }
      else if (m = k.match(/^\+(\w+)$/)) { if (TRACES[m[1]]) { if (!S.tr.includes(m[1])) { S.tr.push(m[1]); dirty(); o.push(['or', 'Trace : ' + TRACES[m[1]][0]]); } } else S.fl[m[1]] = 1; }
      else if (m = k.match(/^-(\w+)$/)) { S.tr = S.tr.filter(x => x !== m[1]); dirty(); }
      else if (m = k.match(/^>>(.+)$/)) r.next = m[1]; else if (m = k.match(/^>(.+)$/)) { S.seq.push({ id: m[1], d: S.day + 1 + (Math.random() * 2 | 0) }); o.push(['m', 'Cette histoire aura une suite']); }
      else if (m = k.match(/^aff[=+](\d)/)) { if (S.aff) { if (k[3] === '=') S.aff.p = +m[1]; S.seq.push({ id: '*aff', d: S.day + 1 }); o.push(['m', 'Cette histoire aura une suite']); } }
      else if (m = k.match(/^!(\w+)$/)) r.act = m[1] === 'chute' ? (S.a < 4 ? 'prison' : 'coup') : FALL[m[1]];
    }
    if (S.sus >= 100 && !r.act) { r.act = 'prison'; o.push(['r', 'Le soupçon déborde : on vient te chercher']); }
    return r;
  }
  /* ---------- Conséquences jouées dans la ville ---------- */
  const SU = {
    garde: ['Un garde volontaire te rejoint', 'b'], ouvrier: ['Un ouvrier te rejoint gratuitement', 'b'], coffre: ['Un coffre t’attend au bout de la rue', 'b'], rabais: ['Tout est à moitié prix jusqu’à demain', 'b'], prod: ['Tes affaires rapportent le double jusqu’à demain', 'b'], force: ['Tes coups font +50 % jusqu’à demain', 'b'], coeurs: ['+2 cœurs, tout de suite', 'b'], calme: ['Deux fois moins d’ennemis cette nuit', 'b'], murs: ['Tes murs sont réparés et montent d’un niveau', 'b'], foule: ['Trois nouvelles têtes au campement', 'b'], etage: ['Un de tes bâtiments gagne un étage', 'b'], pouvoir: ['Ton pouvoir est plein', 'b'],
    raid: ['Cinq voleurs débarquent, maintenant', 'm'], feu: ['Un de tes bâtiments prend feu : va l’éteindre en frappant', 'm'], greve: ['Tes ouvriers font grève jusqu’à demain', 'm'], cher: ['Tout coûte 50 % de plus jusqu’à demain', 'm'], renfort: ['Deux fois plus d’ennemis cette nuit', 'm'], fuite: ['Un de tes gardes s’en va', 'm'], sabot: ['Un de tes murs est saboté', 'm'], police: ['Trois hommes de main te cherchent, maintenant', 'm'], blesse: ['Tu perds 2 cœurs', 'm'], caisse: ['La moitié de tes pièces disparaît', 'm'], caid: ['Un caïd mène l’attaque cette nuit', 'm'],
    mcaid: ['Mission : va battre le caïd installé au campement', 'x'], mcolis: ['Mission : retrouve 4 colis dans la rue avant la nuit', 'x'], mescorte: ['Mission : escorte quelqu’un jusqu’au bout de la rue', 'x']
  };
  const suOk = k => { const t = T(), up = t.biz.some(b => b.lv && b.lv < Math.min(4, t.hq)); return { etage: up, murs: t.wall.some(w => w.lv), pouvoir: !!fam() && S.pow < 70, feu: t.biz.some(b => b.lv), greve: t.ouv > 0, fuite: t.gar > 1, sabot: t.wall.some(w => w.lv), caisse: S.coins > 9, garde: folk() < 22, ouvrier: folk() < 22 }[k] ?? true; };
  /* Donne à chaque choix une conséquence différente, connue d'avance. */
  function assign(ev) {
    const used = new Set(), rec = S.lastSu || (S.lastSu = []), take = (camps, bias) => { let l = Object.keys(SU).filter(k => camps.includes(SU[k][1]) && !used.has(k) && suOk(k)); const f = l.filter(k => !rec.includes(k)); if (f.length > 2) l = f; if (!l.length) return null; const k = l[Math.random() * l.length | 0]; used.add(k); return k; };
    for (const c of ev.ch) {
      if (c.e.startsWith('duel=') || /!/.test(c.e) || />>/.test(c.e)) { if (c.p && !/!/.test(c.e2 || '')) c.k2 = take('m'); continue; } const has = q => q.test(' ' + c.e + ' '), gain = +((c.e.match(/a\+(\d+)/) || [])[1] || 0), pay = has(/ a-/), nice = has(/ p\+| i\+| s-| \+/), bad = has(/ p-| s\+| d\+/);
      c.k = c.p ? take(Math.random() < .25 ? 'x' : 'b') : pay ? take('b') : gain >= 20 ? (bad || gain > 60 ? take('m') : null) : nice && !bad ? take(Math.random() < .4 ? 'x' : 'b') : bad ? take('m') : take('x'); if (c.p && !/!/.test(c.e2 || '')) c.k2 = take('m');
    } S.lastSu = [...used, ...rec].slice(0, 9); return ev;
  }
  const coinsOf = n => Math.max(1, Math.round(n / 9 * (1 + S.a * .1) * (.7 + T().hq * .4)));
  const visitor = () => assign(visitor0());
  function visitor0() {
    const a = S.a, q = S.seq.findIndex(x => x.d <= S.day); if (q >= 0) { const { id } = S.seq.splice(q, 1)[0]; if (id === '*aff') { if (S.aff) return Gen.suite(S, Math.random); } else if (EV[id] && !id.startsWith('F.')) return cp(EV[id]); }
    const pool = Object.values(EV).filter(e => !e.c && e.a[0] <= a && e.a[1] >= a && !S.seen[e.id] && cond(e.if)); if (pool.length && Math.random() < .93) { const v = pool.filter(e => e.if); const l = v.length && Math.random() < .5 ? v : pool; return cp(l[Math.random() * l.length | 0]); }
    return Gen.make(S, a, Math.random, fam());
  }
  const cp = e => ({ ...e, ch: e.ch.map(c => ({ ...c })) });
  function choose(ev, c) { if (ev.id) S.seen[ev.id] = 1; if (c.e.startsWith('duel=')) { const [ok, ko, n] = c.e.slice(5).split(','); return { duel: { ok, ko, n } }; } const ok = c.p ? Math.random() * 100 < c.p : true, r = fx(ok ? c.e : c.e2); r.ok = ok; r.t = ok ? c.t : c.t2; r.su = ok ? c.k : c.k2; r.risk = !!c.p; return r; }
  const herGain = () => Math.round((S.max * 3 + T().hq) * (1 + S.loop * .5) + S.st.boss * 1);
  function heir(loop) { const g = herGain() + (loop ? 15 : 0), k = S; S = fresh({ nom: k.nom, look: k.look, gen: k.gen + 1, loop: k.loop + (loop ? 1 : 0), her: k.her + g, herT: k.herT + g, tal: k.tal, dif: k.dif, voE: k.voE, fins: k.fins, st: { ...k.st, boss: 0 }, opt: k.opt, tuto: 99, seen: loop ? {} : k.seen }); if (Object.keys(S.seen).length > 160) S.seen = {}; dirty(); return g; }
  return { get S() { return S; }, set S(x) { S = x; dirty(); }, fresh, town, T, stats, dirty, cost, cap, folk, prod, stockMax, RT, title, rung, pk, tl, voieOpts, takeVoie, fam, perkDraw, takePerk, fx, visitor, choose, debt, pop, sus, herGain, heir, CRED, cp, SU, assign, coinsOf, suOk };
})();
