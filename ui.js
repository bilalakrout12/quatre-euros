/* Interface, sons, sauvegarde. */
{
  const $ = s => document.querySelector(s), nb = s => String(s).replace(/« /g, '«\u00a0').replace(/ ([»?!:;%€])/g, '\u00a0$1'), esc = s => nb(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const KEY = 'quatre-euros-1', SUF = ['', ' k', ' M', ' Md', ' Bn', ' Bd', ' Tn', ' Td', ' Qn', ' Qd'];
  const num = x => { x = Math.abs(x) < 1e-9 ? 0 : x; const s = x < 0 ? '−' : ''; x = Math.abs(x); if (x < 1000) return s + (x < 10 && x % 1 > .05 ? x.toFixed(1).replace('.', ',') : Math.floor(x + 1e-6)); let e = Math.floor(Math.log10(x) / 3 + 1e-9), m = x / Math.pow(1000, e); if (m >= 999.5) { m /= 1000; e++; } const u = e < SUF.length ? SUF[e] : ' ' + String.fromCharCode(97 + ((e - 10) / 26 | 0), 97 + (e - 10) % 26); return s + (m < 10 ? m.toFixed(2) : m < 100 ? m.toFixed(1) : m.toFixed(0)).replace('.', ',') + u; };
  const eur = x => num(x) + ' €';
  let S, view = 0, tab = 'aff', cam = 0, camT = 0, T = 1200, hop = 0, gold = null, goldIn = 25, busy = false, fallSc = null, mode = null, selV = null, ready = false;

  /* ---------- Icônes ---------- */
  const PAL = { '#': '#1b1030', o: '#ffe066', O: '#c98a2c', w: '#ffffff', r: '#ff6a5a', R: '#a8323e', g: '#7fe8a6', G: '#2f9a62', b: '#8ac8ff', B: '#3a6ac0', v: '#c3a6ff', V: '#6a4ac0', s: '#b8bcd8', S: '#6a6e98', p: '#ff9ad0', e: '#e8b48a', n: '#a8743c' };
  const IC = {
    aff: ['...######...', '..#rrwwrr#..', '.#rrwwrrww#.', '#rrwwrrwwrr#', '############', '.#ee####ee#.', '.#ee#bb#nn#.', '.#ee#bb#nn#.', '.#ee#bb#nn#.', '.#ee####no#.', '.#eeeeeenn#.', '.##########.'],
    pou: ['............', '.o....o....o', '.oo..oo...oo', '.ooo.ooo.ooo', '.ooooooooooo', '.oooooooooOO', '.oroobooroOO', '.oooooooooOO', '.###########', '.OOOOOOOOOOO', '.ooooooooooo', '............'],
    dos: ['............', '############', '#wwwwwwwwww#', '##wwwwwwww##', '#w#wwwwww#w#', '#ww#wwww#ww#', '#www####www#', '#wwwwrrwwww#', '#wwwrRRrwww#', '#wwwwrrwwww#', '############', '............'],
    voi: ['....####....', '...#gggg#...', '...#gGGg#...', '....#gg#....', '...##GG##...', '.##..GG..##.', '#gg#.GG.#gg#', '#gG##GG##gG#', '.##..GG..##.', '.....nn.....', '.....nn.....', '....nnnn....'],
    dyn: ['.##########.', '.#vvvv#oooo#', '.#vVvv#oOoo#', '.#vvVv#ooOo#', '.#vvvv#oooo#', '.##########.', '.#oooo#vvvv#', '.#oOoo#vVvv#', '..#oOo#vVv#.', '...#oo#vv#..', '....#o#v#...', '.....###....'],
    r: ['............', '..rr..rr....', '.rrrrrrrr...', '.rwrrrrrr...', '.rrrrrrrr...', '..rrrrrr....', '...rrrr.....', '....rr......'], c: ['....oooo....', '...oowwoo...', '..oowooooo..', '..oowoOooo..', '..oowoOooo..', '..oowoOooO..', '..ooooooOO..', '...ooooOO...', '....OOOO....'],
    o: ['............', '...VVVVVV...', '..VvvvvvvV..', '.VvwwvvwwvV.', '.VvwRvvRwvV.', '.VvvvvvvvvV.', '..VvVVVVvV..', '...VvvvvV...', '....VVVV....'], v: ['....ww......', '...gwwg.....', '..gggggg....', '..gwwwwg....', '..gggggg....', '...gwwg.....', '....ss......', '....ss......'],
    g: ['.........ww.', '........wsw.', '.......wsw..', '......wsw...', '.....wsw....', '..n.wsw.....', '..nnsw......', '...nn.......', '..n.nn......', '.n..........'], m: ['.....pp.....', '.....pp.....', '.pppppppppp.', '..ppwpppp...', '...pppppp...', '...pppppp...', '..ppp..ppp..', '..pp....pp..'],
    a: ['..BBBBBBBB..', '.BbbbbbbbbB.', '.Bb##bb##bB.', '.Bb##bb##bB.', '.BbbbbbbbbB.', '.Bb######bB.', '.BbbbbbbbbB.', '..BBBBBBBB..', '....BBBB....'], h: ['.....ww.....', '..w..ww..w..', '...w.ww.w...', '....oooo....', '.wwwoooowww.', '....oooo....', '...w.ww.w...', '..w..ww..w..', '.....ww.....'],
    x: ['....gggg....', '...gGGGGg...', '..gG....Gg..', '..gG.gg.Gg..', '..gG.gg.Gg..', '..gG....Gg..', '...gGGGGg...', '....gggg....']
  };
  const ico = k => { const L = IC[k], c = document.createElement('canvas'); c.width = c.height = 12; const g = c.getContext('2d'), o = (12 - L.length) >> 1; L.forEach((l, y) => [...l].forEach((q, x) => { if (PAL[q]) { g.fillStyle = PAL[q]; g.fillRect(x, y + o, 1, 1); } })); return c; };
  const put = (el, c) => { el.replaceChildren(c); return el; };
  document.querySelectorAll('#nav button').forEach(b => b.prepend(ico(b.dataset.t || 'dos')));

  /* ---------- Son ---------- */
  let ac = null, mT = 0, mI = 0;
  const boot = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (ac && ac.state === 'suspended') ac.resume(); };
  const note = (f, d = .08, v = .05, ty = 'square', w = 0, to) => { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + w; o.type = ty; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02); };
  const snd = { tap: () => note(620 + Math.random() * 90, .05, .022), buy: () => { note(440, .06, .04); note(660, .08, .04, 'square', .05); }, no: () => note(150, .12, .05, 'sawtooth'), ok: () => [523, 659, 784].forEach((f, i) => note(f, .1, .045, 'square', i * .07)), ko: () => [330, 262, 196].forEach((f, i) => note(f, .14, .05, 'triangle', i * .1)), up: () => [392, 523, 659, 784, 1046].forEach((f, i) => note(f, .2, .05, 'square', i * .1)), fall: () => note(320, .9, .07, 'sawtooth', 0, 55), mile: () => [784, 988, 1175].forEach((f, i) => note(f, .09, .04, 'square', i * .05)), dig: () => note(110 + Math.random() * 60, .06, .07, 'sawtooth') };
  const play = k => { if (S && S.opt.snd) { boot(); snd[k](); } };
  const SCL = [[0, 3, 5, 7, 10], [0, 2, 4, 7, 9], [0, 2, 5, 7, 9], [0, 2, 3, 7, 10], [0, 4, 5, 7, 11], [0, 3, 5, 6, 10], [0, 2, 3, 7, 8], [0, 1, 5, 7, 8], [0, 4, 7, 9, 11]];
  const music = () => { if (!S || !S.opt.mus || !ac || document.hidden) return; const now = ac.currentTime; if (mT < now) mT = now + .05; while (mT < now + .5) { const a = E.act(), s = SCL[a], b = 130.8 * Math.pow(2, [0, -2, 0, 3, 5, -3, -5, 1, 7][a] / 12), w = mT - now, i = mI++; const n = s[(i * 3 + (i >> 3) * 2 + (i % 7 === 0)) % 5]; if (i % 8 !== 7) note(b * Math.pow(2, n / 12 + 1 + (i % 5 === 0)), .22, .018, 'square', w); if (i % 4 === 0) note(b * Math.pow(2, s[(i >> 3) % 5] / 12), .5, .045, 'triangle', w); mT += [.24, .22, .26, .2, .25, .19, .3, .28, .34][a]; } };
  setInterval(music, 200);

  /* ---------- Sauvegarde ---------- */
  let store = {}; const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return store[k]; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { store[k] = v; } } };
  const save = () => { if (!ready) return; S.last = Date.now(); ls.set(KEY, JSON.stringify(S)); };
  const load = t => { try { const o = JSON.parse(t); if (!o || !Array.isArray(o.lv) || o.lv.length !== BIZ.length) return null; return { ...E.fresh(), ...o, opt: { snd: 1, mus: 0, ...o.opt } }; } catch (e) { return null; } };
  setInterval(save, 5000); addEventListener('pagehide', save); addEventListener('visibilitychange', () => { if (document.hidden) save(); else if (ready) back(); });
  const back = () => { const sec = (Date.now() - S.last) / 1000; S.last = Date.now(); const g = E.offline(sec); if (g > 0 && sec > 180) toast(`Pendant ton absence, tes gérants ont encaissé ${eur(g)}.`); };

  /* ---------- Affichage de base ---------- */
  const tq = []; let tOn = 0; const toast = (t, k = '') => { if (tq.length > 3) tq.shift(); tq.push([t, k]); tNext(); }; const tNext = () => { if (tOn || busy || !tq.length) return; const [t, k] = tq.shift(), d = document.createElement('div'); d.className = 'toast px ' + k; d.textContent = nb(t); tOn = 1; $('#toasts').append(d); setTimeout(() => { d.remove(); tOn = 0; tNext(); }, tq.length ? 2200 : 3400); };
  const CLO = ['#c8452f', '#4a5a7a', '#3a3a54', '#23233a', '#5a1f6a', '#7a1f2f', '#c8ccd8', '#4a3a8a', '#fff8e4'];
  const meFace = a => Art.face({ ...S.look, cl: CLO[a], bg: ['#6a7a5a', '#5a6a8a', '#7a6a4a', '#4a5a7a', '#5a3a6a', '#3a4a7a', '#8a4a3a', '#2a1a4a', '#8a6ab0'][a], act: a });
  const meCol = () => [CLO[view], Art.SK[S.look.sk], S.look.hc, '#2b2b44'];
  const draw = (cv, px) => { cv.width = px.w; cv.height = px.h; cv.getContext('2d').putImageData(px.img, 0, 0); };
  let avaK = ''; const hud = () => {
    const a = E.act(), k = a + JSON.stringify(S.look); if (k !== avaK) { avaK = k; draw($('#ava'), meFace(a)); }
    $('#cash').textContent = eur(S.cash); $('#ttl').textContent = RUNGS[S.rung] + (S.deg ? `, rang ${S.deg + 1}` : ''); const lv = E.levy(); $('#ips').textContent = '+' + eur(E.ips(false) * (1 - lv)) + '/s'; $('#ips').className = lv ? 'r' : '';
    $('#inf').textContent = num(S.inf); $('#popn').textContent = Math.round(S.pop); $('#popb').style.transform = `scaleX(${S.pop / 100})`; $('#popb').style.setProperty('--c', S.pop < 35 ? '#ff8a78' : S.pop < 55 ? '#ffe066' : '#7fe8a6'); $('#susn').textContent = Math.round(S.sus); $('#susb').style.transform = `scaleX(${S.sus / 100})`;
    $('#ferb').style.transform = `scaleX(${S.ferT > 0 ? S.ferT / 12 : (S.fer || 0) / 100})`; $('#ferl').textContent = S.ferT > 0 ? 'FERVEUR ×3' : 'Ferveur';
    $('#lieun').textContent = S.dig ? 'Évasion' : ACTS[view].lieu; $('#prev').style.visibility = view > 0 && !S.dig ? '' : 'hidden'; $('#nxt').style.visibility = view < a && !S.dig ? '' : 'hidden';
    const g = E.goals(), can = g.every(x => x.ok), due = g.filter(x => x.k !== 'duel').every(x => x.ok); $('#nav [data-t=pou]').classList.toggle('pt', can || due); $('#nav [data-t=dyn]').classList.toggle('pt', TALENTS.some(t => S.her >= E.talCost(t) && (S.tal[t.id] || 0) < t.max));
    const D = $('#digm'); D.hidden = !S.dig; if (S.dig) D.textContent = `Touche pour creuser : ${Math.round(S.dig.n / S.dig.tot * 100)} %`;
  };

  /* ---------- Onglet Affaires ---------- */
  let rows = [];
  function tabAff() {
    const P = $('#pan'); P.innerHTML = `<div class="modes">${[[1, '×1'], [10, '×10'], ['pal', 'Palier'], ['max', 'Max']].map(([k, l]) => `<button class="px ${S.buy === k ? 'on' : ''}" data-m="${k}">${l}</button>`).join('')}</div>`; rows = [];
    P.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const m = b.dataset.m; S.buy = isNaN(m) ? m : +m; play('tap'); tabAff(); });
    for (let i = view * 5; i < view * 5 + 5; i++) {
      const o = E.open(i), d = document.createElement('div'); d.className = 'card px biz'; if (!o) { d.style.opacity = .55; d.innerHTML = `<div class="th"></div><div style="grid-column:2/-1"><b>${BIZ[i].n}</b><small>S’ouvre au titre : ${RUNGS[i]}</small></div>`; put(d.querySelector('.th'), Art.thumb(i, 0)); P.append(d); continue; }
      d.innerHTML = `<button class="th" aria-label="Lancer ${esc(BIZ[i].n)}"></button><div><b>${esc(BIZ[i].n)}</b><small class="s"></small><div class="bar"><i style="--c:#ffb03c;transform:scaleX(0)"></i></div><small class="q"></small></div><div><button class="px buy"></button><button class="px hire"></button></div>`;
      const th = d.querySelector('.th'); const r = { i, d, th, st: -1, bar: d.querySelector('.bar i'), s: d.querySelector('.s'), q: d.querySelector('.q'), buy: d.querySelector('.buy'), hire: d.querySelector('.hire') };
      th.onclick = () => { if (S.lv[i] && !S.mg[i] && E.start(i)) play('tap'); focus(i); tuto(2); };
      r.buy.onclick = () => { const n = E.buy(i); if (n) { play('buy'); focus(i); tuto(1); if (S.lv[i] >= 10) tuto(3); } else play('no'); upAff(); };
      r.hire.onclick = () => { if (E.hire(i)) { play('ok'); toast(`${BIZ[i].m} fait tourner l’affaire. Plus besoin de toucher.`); tuto(5); } else play('no'); upAff(); };
      rows.push(r); P.append(d);
    }
    if (view < E.act()) { const m = document.createElement('p'); m.className = 'm'; m.style.padding = '2px 6px'; m.textContent = 'Ces affaires continuent de tourner, même quand tu regardes ailleurs.'; P.append(m); }
    upAff();
  }
  const setT = (el, t) => { if (el._t !== t) { el._t = t; el.textContent = nb(t); } };
  function upAff() {
    for (const r of rows) {
      const i = r.i, l = S.lv[i], st = l ? (l >= 200 ? 3 : l >= 75 ? 2 : l >= 25 ? 1 : 0) : -2;
      if (st !== r.st) { r.st = st; const c = document.createElement('canvas'), s = Art.thumb(i, l); c.width = s.width; c.height = s.height; c.getContext('2d').drawImage(s, 0, 0); r.th.replaceChildren(c); r.lv = document.createElement('span'); r.lv.className = 'lv'; r.th.append(r.lv); r.lv.hidden = !l; }
      setT(r.lv, l); setT(r.s, l ? (S.mg[i] ? BIZ[i].m : 'Touche l’image pour lancer') : BIZ[i].d);
      setT(r.q, l ? `${eur(E.perCycle(i))}, palier ${E.nextM(l)} : ×2` : 'Pas encore à toi');
      const n = E.nBuy(i), c = E.cost(i, n), can = S.cash >= c; setT(r.buy, `${l ? '+' + n : 'Acheter'}\n${eur(c)}`); r.buy.style.whiteSpace = 'pre'; r.buy.className = 'px buy ' + (can ? 'go' : 'no');
      const mc = E.mgCost(i); r.hire.hidden = !!S.mg[i] || !l; if (!r.hire.hidden) { setT(r.hire, 'Gérant ' + eur(mc)); r.hire.className = 'px hire ' + (S.cash >= mc ? 'ok' : 'no'); }
    }
  }
  const bars = () => { for (const r of rows) { const p = E.run[r.i], t = BIZ[r.i].t; r.bar.style.transform = `scaleX(${p < 0 ? 0 : S.mg[r.i] && t / 1 < 1.3 && S.lv[r.i] > 50 ? 1 : Math.min(1, p / t)})`; } };
  const focus = i => { const a = i / 5 | 0; if (a !== view) { view = a; } camT = clampC(Art.S0 + (i % 5) * Art.SLOT - cv.width / 2); };

  /* ---------- Onglet Pouvoir ---------- */
  function tabPou() {
    rows = []; const P = $('#pan'), g = E.goals(), top = S.rung >= 44, nx = top ? `Rang divin ${S.deg + 2}` : RUNGS[S.rung + 1]; const due = g.filter(x => x.k !== 'duel').every(x => x.ok), dg = g.find(x => x.k === 'duel'), all = g.every(x => x.ok);
    let h = `<div class="card px"><p class="m">Prochain titre</p><h2 class="or" style="font-size:25px;margin:2px 0 6px">${nx}</h2>${g.map((x, i) => `<div class="goal"><i class="tick ${x.ok ? 'y' : ''}" data-k="${i}"></i><span>${esc(x.t)}</span><b data-v="${i}"></b><div class="bar"><i data-b="${i}"></i></div></div>`).join('')}<button id="rise" class="px" style="width:calc(100% - 6px);margin-top:10px;font-size:20px"></button></div>`;
    if (S.debts.length) h += `<div class="card px" style="--bc:#d8606a"><h3 class="r">Dettes</h3>${S.debts.map((d, i) => `<div class="row" style="margin:7px 0"><div class="gr">${esc(E.CRED[d.w] || d.w)}<br><span class="r" data-d="${i}"></span> <span class="m">prélève ${Math.round(d.p * 100)} %</span></div><button class="px" data-pay="${i}">Payer</button></div>`).join('')}</div>`;
    h += `<div class="card px"><h3>Coups de pouce</h3><p class="m" style="margin-bottom:8px">Sans attente. Le prix monte à chaque usage, jusqu’au prochain titre.</p><div class="dec">${E.DEC.map((d, i) => `<button class="px" data-dec="${i}">${d.n}<small>${d.d}</small><small data-dc="${i}"></small></button>`).join('')}</div></div>`;
    if (S.rung >= 10) { const t = E.terr(), o = E.odds(); h += `<div class="card px"><h3>Conquête n° ${S.cq + 1}</h3><p><b class="or">${esc(Gen.cap(t.n))}</b>, territoire ${t.tr}. <span class="m">${esc(t.d)}</span></p><p class="m" style="margin:4px 0 9px">Revenus conquis : ×${S.cqM.toFixed(2).replace('.', ',')}</p><div class="trio">${o.map((q, i) => `<button class="px" data-cq="${i}">${q.n}<small>${q.p} %</small><small data-cc="${i}"></small></button>`).join('')}</div></div>`; }
    if (S.laws.length) h += `<div class="card px"><h3>Lois promulguées : ${S.laws.length}</h3>${S.laws.slice(-6).reverse().map(l => `<p style="margin:5px 0">${LOIS[l][0]} <span class="g">${LOIS[l][1]}</span></p>`).join('')}</div>`;
    P.innerHTML = nb(h).replace(/\u00a0;/g, ' ;');
    P.querySelector('#rise').onclick = () => { const g = E.goals(); if (g.every(x => x.ok)) { const r = E.rise(); if (r) rung(r); } else if (g.find(x => x.k === 'duel' && !x.ok) && g.filter(x => x.k !== 'duel').every(x => x.ok)) duel('*rung', '*rung', rival()); else play('no'); };
    P.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => { const o = E.decree(E.DEC[+b.dataset.dec]); if (o) { play('ok'); toast(outTxt(o)); if (S.sus >= 100) check(); } else play('no'); upPou(); });
    P.querySelectorAll('[data-cq]').forEach(b => b.onclick = () => { const r = E.conquer(E.odds()[+b.dataset.cq]); if (!r) { play('no'); return; } play(r.win ? 'mile' : 'ko'); if (r.win) { Art.P.shake = 6; burst(20); } toast(r.win ? `${Gen.cap(r.t.n)} est à toi. Revenus ×${r.g.toFixed(3).replace('.', ',')}.` : `${Gen.cap(r.t.n)} résiste. La prochaine tentative sera plus facile.`, r.win ? '' : 'bad'); achv(); const y = P.scrollTop; tabPou(); P.scrollTop = y; });
    P.querySelectorAll('[data-pay]').forEach(b => b.onclick = () => { const d = S.debts[+b.dataset.pay]; if (!d) return; const p = Math.min(S.cash * .9, d.a); S.cash -= p; d.a -= p; play('buy'); if (d.a < 1) S.debts = S.debts.filter(x => x !== d); tabPou(); });
    upPou();
  }
  const rival = () => S.rung % 5 === 4 ? ['Solange Vidal-Roche', 'Solange Vidal-Roche', 'Solange Vidal-Roche', 'Le Premier ministre sortant', 'La coalition des rois', 'Le Conseil des Neuf', 'L’amiral de Saturne', 'Le Noyau', 'Le doyen des dieux'][E.act()] : 'Un rival';
  let sig = ''; const gsig = () => E.goals().map(x => x.ok).join() + S.debts.length + S.rung + S.deg + S.cq + S.laws.length;
  function upPou() {
    const P = $('#pan'), g = E.goals(), sg = gsig(); if (sg !== sig) { sig = sg; const y = P.scrollTop; tabPou(); P.scrollTop = y; return; }
    g.forEach((x, i) => { const v = P.querySelector(`[data-v="${i}"]`); if (!v) return; setT(v, x.k === 'duel' ? (x.ok ? 'Gagné' : 'À livrer') : x.k === '€' ? `${eur(Math.min(x.c, x.m))} / ${eur(x.m)}` : `${num(Math.floor(x.c))} / ${num(Math.ceil(x.m))}`); v.className = x.ok ? 'g' : ''; P.querySelector(`[data-b="${i}"]`).style.transform = `scaleX(${x.k === 'sus' ? (x.ok ? 1 : .3) : Math.min(1, x.c / x.m)})`; });
    const b = P.querySelector('#rise'), all = g.every(x => x.ok), du = !all && g.some(x => x.k === 'duel' && !x.ok) && g.filter(x => x.k !== 'duel').every(x => x.ok); setT(b, all ? 'Prendre le titre' : du ? 'Affronter : ' + rival() : 'Pas encore'); b.className = 'px ' + (all ? 'go' : du ? 'ko' : 'no');
    P.querySelectorAll('[data-d]').forEach(e => setT(e, eur(S.debts[+e.dataset.d]?.a || 0)));
    const cs = (c) => (c.k === '€' ? eur(c.v) : c.k === 'inf' ? num(c.v) + ' infl.' : '+' + Math.round(c.v) + ' soupçon'); P.querySelectorAll('[data-dc]').forEach(e => { const c = E.decCost(E.DEC[+e.dataset.dc]); setT(e, cs(c)); e.style.color = c.ok ? '#ffe066' : '#ff8a78'; });
    if (S.rung >= 10) { const o = E.odds(); P.querySelectorAll('[data-cc]').forEach(e => { const c = o[+e.dataset.cc].c, ok = (c.k === '€' ? S.cash : S.inf) >= c.v; setT(e, cs(c)); e.style.color = ok ? '#ffe066' : '#ff8a78'; }); }
  }

  /* ---------- Onglet Voies ---------- */
  function tabVoi() {
    rows = []; const P = $('#pan'), a = E.act(), nv = E.needVoie(), n = Object.keys(S.voE).length; const v = selV && VX[selV];
    let h = `<div class="card px"><h3>Ton arbre</h3><p class="m">${n} voies explorées sur ${VOIES.length}, toutes dynasties confondues. Chacune donne +4 % de revenus, pour toujours.</p></div>`;
    h += `<div class="card px" id="vd" style="min-height:112px">${v ? `<b style="font-size:20px;color:${FAM[v.id[0]].c}">${esc(v.n)}</b> <span class="m">${FAM[v.id[0]].n}</span><p style="margin:4px 0">${esc(v.d)}</p><p class="g">${v.l}</p>${v.from ? `<p class="m" style="margin-top:4px">Accessible depuis : ${v.from.split(' ').map(f => VX[f].n).join(', ')}</p>` : ''}` : 'Touche une case pour voir où elle mène.'}</div><div id="tree"><svg></svg>`;
    for (let q = 0; q < 9; q++) h += `<p class="al"><span>${ACTS[q].n}</span></p><div class="tr">${VOIES.filter(v => v.a === q).map(v => { const t = S.voies.includes(v.id), reach = !v.from || v.from.split(' ').some(f => S.voies.includes(f)), past = S.voies.some(o => VX[o].a === q) && !t; return `<button class="nd px ${t ? 't' : ''} ${S.voE[v.id] && !t ? 'x' : ''} ${!t && (past || (q <= a && !reach)) ? 'lk' : ''} ${selV === v.id ? 'sel' : ''}" data-id="${v.id}" aria-label="${esc(v.n)}"></button>`; }).join('')}</div>`;
    h += `</div>`;
    if (S.tr.length) h += `<div class="card px"><h3>Ce qui te colle à la peau</h3>${S.tr.map(t => `<p style="margin:7px 0"><b class="or" style="font-size:17px">${TRACES[t][0]}</b><br>${TRACES[t][1]}</p>`).join('')}</div>`;
    const rl = Object.keys(NPC).filter(k => S.rel[k]); if (rl.length) h += `<div class="card px"><h3>Relations</h3>${rl.map(k => `<div class="rel"><canvas data-f="${k}"></canvas><span>${NPC[k].n} <span class="m">${NPC[k].r}</span></span><div class="bar"><i style="--c:${S.rel[k] > 0 ? '#7fe8a6' : '#ff8a78'};transform:scaleX(${Math.abs(S.rel[k]) / 100})"></i></div></div>`).join('')}</div>`;
    if (S.log.length) h += `<div class="card px"><h3>Journal</h3>${S.log.slice(0, 20).map(l => `<div class="jr"><span class="m">${RUNGS[l.r]} :</span> ${esc(l.t)}<br><span class="${l.o ? 'g' : 'r'}">${esc(l.c)}</span></div>`).join('')}</div>`;
    P.innerHTML = nb(h).replace(/\u00a0;/g, ' ;'); P.querySelectorAll('.nd').forEach(b => { b.append(ico(b.dataset.id[0])); b.onclick = () => { selV = b.dataset.id; const y = P.scrollTop; tabVoi(); P.scrollTop = y; play('tap'); }; }); P.querySelectorAll('[data-f]').forEach(c => draw(c, Art.face(NPC[c.dataset.f].p)));
    const tr = P.querySelector('#tree'), bx = tr.getBoundingClientRect(), pos = {}; tr.querySelectorAll('.nd').forEach(b => { const r = b.getBoundingClientRect(); pos[b.dataset.id] = [r.left - bx.left + r.width / 2, r.top - bx.top, r.bottom - bx.top]; });
    let s = ''; for (const v of VOIES) if (v.from) for (const f of v.from.split(' ')) { const A = pos[f], B = pos[v.id], on = S.voies.includes(f) && S.voies.includes(v.id), hl = selV && (selV === v.id || selV === f), m = (A[2] + B[1]) / 2 | 0; const p = `<path d="M${A[0]} ${A[2]}V${m + (on ? 0 : (v.id.charCodeAt(0) % 5) * 2 - 4)}H${B[0]}V${B[1]}" fill="none" stroke="${on ? '#ffe066' : hl ? '#fff' : '#4a4f94'}" stroke-width="${on || hl ? 4 : 2}"/>`; s = on || hl ? s + p : p + s; } tr.querySelector('svg').innerHTML = s;
  }

  /* ---------- Onglet Dynastie ---------- */
  function tabDyn() {
    rows = []; const P = $('#pan'), g = E.herGain(), na = Object.keys(S.ach).length;
    let h = `<div class="card px"><h3>${S.gen === 1 ? 'Première génération' : S.gen + 'e génération'}${S.uni ? ', ' + UNIVERS[1 + (S.uni - 1) % (UNIVERS.length - 1)][0].toLowerCase() : ''}</h3><p>Passe la main à ton héritier : il repart de Decazeville avec quatre euros, mais avec ton nom, tes talents et <b class="or">+6 % de revenus par point d’héritage</b>.</p><p style="margin:8px 0">Héritage disponible : <b class="or">${S.her}</b>, total ${S.herT}<br>Si tu passes la main maintenant : <b class="${g ? 'g' : 'r'}">+${g}</b></p>${S.rung < 9 ? '<p class="m">Possible à partir du titre de maire.</p>' : `<button class="px ok" id="heir" style="width:calc(100% - 6px)">Passer la main</button>`}${S.rung >= 44 ? `<button class="px go" id="bang" style="width:calc(100% - 6px);margin-top:12px">Créer un nouvel univers</button>` : ''}</div>`;
    h += `<div class="card px"><h3>Talents de famille</h3>${TALENTS.map(t => { const l = S.tal[t.id] || 0, c = E.talCost(t), mx = l >= t.max; return `<div class="row" style="margin:10px 0"><div class="gr"><b style="font-size:17px">${t.n} ${l ? l : ''}</b><br><span class="m">${t.d}</span></div><button class="px ${mx ? 'no' : S.her >= c ? 'go' : 'no'}" data-ta="${t.id}" style="min-width:74px">${mx ? 'Max' : c + (c > 1 ? ' pts' : ' pt')}</button></div>`; }).join('')}</div>`;
    h += `<div class="card px"><h3>Succès : ${na} sur ${E.ACH.length}</h3><p class="m" style="margin-bottom:8px">+1 % de revenus chacun.</p><div class="ac">${E.ACH.map(a => `<div class="${S.ach[a.id] ? 'y' : ''}"><b>${a.n}</b>${a.d}</div>`).join('')}</div></div>`;
    if (S.chron.length) h += `<div class="card px"><h3>Chroniques</h3>${S.chron.map(c => `<div class="jr"><b class="or" style="font-size:16px">${esc(c.n || 'Anonyme')}, génération ${c.g}</b><br>${RUNGS[c.r]}${c.d ? ', rang ' + (c.d + 1) : ''}<br><span class="m">${c.v.map(v => VX[v].n).join(', ')}</span></div>`).join('')}</div>`;
    P.innerHTML = nb(h).replace(/\u00a0;/g, ' ;');
    P.querySelectorAll('[data-ta]').forEach(b => b.onclick = () => { if (E.talBuy(TALENTS.find(t => t.id === b.dataset.ta))) { play('ok'); const y = P.scrollTop; tabDyn(); P.scrollTop = y; } else play('no'); });
    const hb = P.querySelector('#heir'); if (hb) hb.onclick = () => ask('Passer la main ?', `Tu quittes la scène comme ${RUNGS[S.rung].toLowerCase()}. Argent, affaires, voies et traces repartent de zéro. Ton héritier reçoit ${E.herGain()} points d’héritage.`, 'Passer la main', () => { const n = E.heir(0); newLife(`Ton héritier reçoit ${n} points. Dépense-les dans Dynastie.`); });
    const bb = P.querySelector('#bang'); if (bb) bb.onclick = () => ask('Créer un nouvel univers ?', 'Tout recommence, avec d’autres lois physiques : revenus ×3 définitifs et 25 points d’héritage en plus. Tes talents, tes succès et tes voies explorées restent.', 'Que la lumière soit', () => { E.heir(1); const u = UNIVERS[1 + (E.S.uni - 1) % (UNIVERS.length - 1)]; Art.P.shake = 26; newLife(`${u[0]}. ${u[1]}`); });
  }
  const newLife = t => { S = E.S; view = 0; cam = camT = 0; tab = 'aff'; avaK = ''; close(); go('aff'); play('up'); toast(t); achv(); save(); };
  const go = t => { tab = t; sig = ''; document.querySelectorAll('#nav [data-t]').forEach(b => b.classList.toggle('s', b.dataset.t === t)); $('#pan').scrollTop = 0; hintR(); ({ aff: tabAff, pou: tabPou, voi: tabVoi, dyn: tabDyn })[t](); };
  document.querySelectorAll('#nav [data-t]').forEach(b => b.onclick = () => { play('tap'); if (b.dataset.t === 'aff' && tab !== 'aff') view = E.act(); go(b.dataset.t); if (b.dataset.t === 'pou') tuto(6); });

  /* ---------- Fenêtres ---------- */
  const box = $('#box'), mod = $('#mod');
  const show = (h, full) => { busy = true; $('#toasts').replaceChildren(); mod.hidden = false; mod.className = full ? 'full' : ''; box.innerHTML = nb(h).replace(/\u00a0;/g, ' ;'); box.scrollTop = 0; box.style.animation = 'none'; box.offsetWidth; box.style.animation = ''; $('#hint').hidden = true; };
  const close = () => { busy = false; mod.hidden = true; fallSc = null; hintR(); tNext(); };
  const ask = (t, p, ok, f) => { show(`<h2 style="font-size:24px" class="or">${t}</h2><p class="txt" style="margin-top:8px">${p}</p><div class="chs"><button class="px go" id="y">${ok}</button><button class="px" id="n">Annuler</button></div>`, 1); $('#y').onclick = f; $('#n').onclick = close; };
  const outTxt = o => o.map(x => x[0] === '€' ? `${x[1] < 0 ? '' : '+'}${eur(x[1])}` : x[0] === 'inf' ? `Influence ${x[1] < 0 ? '' : '+'}${num(x[1])}` : x[0] === 'pop' ? `Popularité ${sg(x[1])}` : x[0] === 'sus' ? `Soupçon ${sg(x[1])}` : '').filter(Boolean).join(', ');
  const sg = v => (v < 0 ? '−' : '+') + Math.abs(Math.round(v));
  const outs = o => o.map(x => { const q = (c, t) => `<span class="${c}">${esc(t)}</span>`; switch (x[0]) { case '€': return q(x[1] < 0 ? 'r' : 'or', `${x[1] < 0 ? '' : '+'}${eur(x[1])}`); case 'inf': return q(x[1] < 0 ? 'r' : 'v', `Influence ${x[1] < 0 ? '' : '+'}${num(x[1])}`); case 'pop': return q(x[1] < 0 ? 'r' : 'g', `Popularité ${sg(x[1])}`); case 'sus': return Math.round(x[1]) ? q(x[1] > 0 ? 'r' : 'g', `Soupçon ${sg(x[1])}`) : ''; case 'dette': return q('r', `Dette ${eur(x[1])}`); case 'rel': return q(x[2] < 0 ? 'r' : 'g', `${NPC[x[1]].n} ${sg(x[2])}`); case 'trace': return q('or', 'Trace : ' + TRACES[x[1]][0]); case 'titre': return q('or', 'Tu es : ' + x[1]); case 'suite': return q('m', 'Cette histoire aura une suite'); default: return q('g', x[1]); } }).join('');
  function chips(c) {
    const o = [], f = (e, risk) => { const s = new Set(); for (const k of (e || '').split(/\s+/)) { let m; if (m = k.match(/^a([+-])(\d+)/)) s.add(m[1] === '+' ? `<span class="or">€ ${'▲'.repeat(+m[2] > 150 ? 3 : +m[2] > 60 ? 2 : 1)}</span>` : `<span class="r">€ ${'▼'.repeat(+m[2] > 150 ? 3 : +m[2] > 60 ? 2 : 1)}</span>`); else if (m = k.match(/^i([+-])/)) s.add(`<span class="${m[1] === '+' ? 'v' : 'r'}">Influence ${m[1] === '+' ? '▲' : '▼'}</span>`); else if (m = k.match(/^p([+-])/)) s.add(`<span class="${m[1] === '+' ? 'g' : 'r'}">Popularité ${m[1] === '+' ? '▲' : '▼'}</span>`); else if (m = k.match(/^s([+-])/)) s.add(`<span class="${m[1] === '+' ? 'r' : 'g'}">Soupçon ${m[1] === '+' ? '▲' : '▼'}</span>`); else if (/^s=/.test(k)) s.add('<span class="g">Soupçon apaisé</span>'); else if (/^d\+/.test(k)) s.add('<span class="r">Dette</span>'); else if (/^r-/.test(k)) s.add('<span class="r">Perte de titre</span>'); else if (/^r\+[1-9]/.test(k)) s.add('<span class="or">Titre ▲</span>'); else if (/^x1/.test(k)) s.add('<span class="or">Revenus à vie ▲</span>'); else if (/^b\+/.test(k)) s.add('<span class="g">Niveaux ▲</span>'); else if (/^\+/.test(k)) s.add('<span class="m">Laisse une trace</span>'); else if (/^dig/.test(k)) s.add('<span class="or">À la main</span>'); else if (/^duel/.test(k)) s.add('<span class="r">Duel</span>'); else if (/^!/.test(k)) s.add('<span class="r">Danger</span>'); } return [...s]; };
    if (c.hid) o.push('<span class="m">Chances : à toi de juger</span>'); else if (c.p) o.push(`<b class="${c.p >= 60 ? 'g' : c.p >= 50 ? 'or' : 'r'}" style="font-size:16px">${c.p} %</b>`);
    o.push(...f(c.e)); if (c.p && /!/.test(c.e2)) o.push('<span class="r">Chute possible</span>'); return o.join('');
  }
  function dossier() {
    if (S.dig) { toast('Tu es en pleine évasion. Touche la scène pour creuser.'); return; }
    if (!S.forced) { const nv = E.needVoie(); if (nv && nv.length) return voie(nv); if (E.lawDue()) return loi(); }
    showEv(E.next());
  }
  function showEv(ev) {
    const N = ev.w && NPC[ev.w], fall = ev.id && ev.id.startsWith('F.'); fallSc = ev.sc || null; if (fall) { view = E.act(); }
    show(`<div class="who"><canvas class="px"></canvas><div><span class="tag" style="${fall ? 'color:#ff8a78' : ''}">${fall ? 'Chute' : ev.k || (ev.if && VX[ev.if] ? 'Voie : ' + VX[ev.if].n : ev.id && ev.id.startsWith('D.') ? 'Créancier' : 'Dossier')}</span><b>${esc(N ? N.n : ev.nom || 'Affaire publique')}</b><span class="m">${N ? N.r : ACTS[E.act()].lieu}</span></div></div><p class="txt">${esc(ev.txt)}</p><div class="chs"></div>`);
    draw(box.querySelector('canvas'), N ? Art.face(N.p) : Art.randFace(ev.seed || [...(ev.id || 'x')].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7), E.act()));
    const L = box.querySelector('.chs'); let armed = performance.now() + 260;
    for (const c of ev.ch) { const b = document.createElement('button'), m = c.l.match(/^\{(\w+)\}\s*/); if (m) { c.l = c.l.slice(m[0].length); if (!E.cond(m[1])) continue; } b.className = 'ch px'; if (c.fam) b.style.setProperty('--bc', FAM[c.fam].c); b.innerHTML = `${esc(c.l)}<div class="chips">${chips(c)}</div>`; b.onclick = () => { if (performance.now() < armed) return; pickCh(ev, c); }; L.append(b); }
  }
  function pickCh(ev, c) {
    const r = E.choose(ev, c); if (r.duel) return duel(r.duel.ok, r.duel.ko, r.duel.n);
    play(r.fall ? 'fall' : r.ok ? 'ok' : 'ko'); if (r.fall || !r.ok) Art.P.shake = r.fall ? 16 : 6; else burst(10); result(r, c.p ? (r.ok ? 'Réussi' : 'Raté') : null, ev); if (ev.id !== 'intro') tuto(4);
  }
  function result(r, tag, ev) {
    const txt = r.t || (r.fall ? 'Il est trop tard pour changer d’avis.' : 'C’est fait.');
    const more = S.forced; const cv = box.querySelector('.who')?.outerHTML; const keep = box.querySelector('.who canvas');
    show(`<div class="who"></div>${tag ? `<b class="${r.ok === false ? 'r' : 'g'}" style="font-size:20px">${tag}</b>` : ''}<p class="txt">${esc(txt)}</p><div class="outs">${outs(r.out || [])}</div><div class="chs"><button class="px go" id="nx">${S.dig ? 'Creuser' : more ? 'Continuer' : 'Dossier suivant'}</button>${more || S.dig ? '' : '<button class="px" id="cl">Fermer</button>'}</div>`);
    const w = box.querySelector('.who'); if (keep) w.append(keep); else w.remove();
    const t0 = performance.now() + 220; $('#nx').onclick = () => { if (performance.now() < t0) return; if (S.dig) { close(); return; } if (more) return showEv(E.next()); close(); dossier(); }; const cl = $('#cl'); if (cl) cl.onclick = () => { close(); check(); }; achv(); save();
  }
  function voie(l) {
    show(`<h2 class="or" style="font-size:25px">Choisis ta voie</h2><p class="txt" style="margin:6px 0 12px">${ACTS[E.act()].n}. Une seule porte : les autres se ferment jusqu’à la fin de cette vie.</p><div class="chs"></div>`, 1);
    const L = box.querySelector('.chs'); for (const v of l) { const b = document.createElement('button'); b.className = 'vo px'; b.style.setProperty('--bc', FAM[v.id[0]].c); b.innerHTML = `<b>${esc(v.n)}${S.voE[v.id] ? '' : ' <span class="or" style="font-size:14px">nouvelle</span>'}</b><small>${esc(v.d)}</small><em>${v.l}</em>`; b.prepend(ico(v.id[0])); b.onclick = () => { const n = E.takeVoie(v.id); play('up'); burst(30); close(); toast(`Voie prise : ${v.n}.${n ? ' +4 % de revenus pour toute ta lignée.' : ''}`); achv(); go(tab); save(); }; L.append(b); }
  }
  function loi() {
    const l = E.lawDraw(); show(`<h2 class="or" style="font-size:25px">Une loi à ton nom</h2><p class="txt" style="margin:6px 0 12px">Tu peux en promulguer une seule. Elle dure toute ta vie.</p><div class="chs"></div>`, 1);
    for (const i of l) { const b = document.createElement('button'); b.className = 'ch px'; b.innerHTML = `<b style="font-size:19px">${LOIS[i][0]}</b><div class="chips"><span class="g">${LOIS[i][1]}</span></div>`; b.onclick = () => { E.lawTake(i); play('ok'); close(); toast('Promulguée : ' + LOIS[i][0]); if (tab === 'pou') go('pou'); }; box.querySelector('.chs').append(b); }
  }
  /* ---------- Duel ---------- */
  const DU = [['Attaquer', 'Promettre', 'Chiffrer'], ['Attaquer', 'Promettre', 'Chiffrer'], ['Attaquer', 'Promettre', 'Chiffrer'], ['Attaquer', 'Promettre', 'Chiffrer'], ['Charger', 'Séduire', 'Manœuvrer'], ['Menacer', 'Séduire', 'Démontrer'], ['Aborder', 'Leurrer', 'Calculer'], ['Tonner', 'Enchanter', 'Raisonner'], ['Foudroyer', 'Exaucer', 'Prouver']];
  const TELL = [['serre les poings et avance d’un pas', 'a le sourire du chasseur', 'élève la voix avant même de parler', 'pointe déjà un doigt vers toi'], ['ouvre grand les bras vers la salle', 'a la main sur le cœur', 'prend une voix de miel', 'regarde la foule comme un gâteau'], ['ajuste ses lunettes et trie ses fiches', 'murmure un pourcentage', 'aligne trois stylos', 'demande un tableau']];
  const WIN = [['Tu coupes court à ses tableaux. La salle se réveille.', 'Trois chiffres, une claque.'], ['Tu désarmes l’attaque d’un sourire. On t’applaudit.', 'Sa colère tombe dans du coton.'], ['Tu démontes la promesse, pièce par pièce.', 'Tu demandes : « Avec quel argent ? » Silence.']], LOSE = ['Mauvaise lecture. La salle siffle.', 'Tu parles, et tu t’entends perdre.', 'La réplique arrive avant ta phrase.'], TIE = ['Même idée au même moment. On rit.', 'Vous parlez en même temps. Match nul.'];
  function duel(ok, ko, name) {
    const a = E.act(), me = 3 + Math.min(4, E.mods().duel) + (S.pop >= 65 ? 1 : 0), foe = 3 + (a > 2 ? 1 : 0) + (a > 5 ? 1 : 0); let h1 = me, h2 = foe, low = 1, msg = `Attaquer bat Chiffrer, Chiffrer bat Promettre, Promettre bat Attaquer. Observe bien.`.replace(/Attaquer|Promettre|Chiffrer/g, m => DU[a][['Attaquer', 'Promettre', 'Chiffrer'].indexOf(m)]), mv, tl; const seed = [...name].reduce((x, c) => x * 31 + c.charCodeAt(0) | 0, 5);
    const R = Math.random, pick = l => l[R() * l.length | 0]; const roll = () => { mv = R() * 3 | 0; tl = R() < .8 ? mv : R() * 3 | 0; };
    const face2 = /Solange/.test(name) ? Art.face(NPC.solange.p) : /Bastien/.test(name) ? Art.face(NPC.bastien.p) : /Anselme/.test(name) ? Art.face(NPC.anselme.p) : /Ancien|Noyau/.test(name) ? Art.face(NPC.ancien.p) : /Toi/.test(name) ? meFace(a) : Art.randFace(seed, a);
    const hp = (n, m) => Array.from({ length: m }, (_, i) => `<i class="${i < n ? 'y' : ''}"></i>`).join('');
    const ren = () => { show(`<p class="tag" style="text-align:center;margin-bottom:8px">${ACTS[a].duel}</p><div class="duel"><div><canvas id="f1" class="px"></canvas><b style="font-size:15px">${esc(S.nom || 'Toi')}</b><div class="hp" style="margin-top:6px">${hp(h1, me)}</div></div><b class="r" style="font-size:24px">VS</b><div><canvas id="f2" class="px"></canvas><b style="font-size:15px">${esc(name)}</b><div class="hp" style="margin-top:6px">${hp(h2, foe)}</div></div></div><p style="font-size:20px;min-height:46px;margin:6px 0">${msg}</p><p class="txt or" style="margin-bottom:10px">L’autre ${pick(TELL[tl])}.</p><div class="trio">${DU[a].map((l, i) => `<button class="px" data-i="${i}">${l}<small>bat ${DU[a][(i + 2) % 3]}</small></button>`).join('')}</div>${low ? '<button class="px ko" id="low" style="width:calc(100% - 6px);margin-top:12px">Coup bas : touche à coup sûr, soupçon +12</button>' : ''}`, 1); draw($('#f1'), meFace(a)); draw($('#f2'), face2); const t0 = performance.now() + 200; box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (performance.now() < t0) return; const i = +b.dataset.i; if (i === mv) { msg = pick(TIE); play('tap'); } else if ((i + 2) % 3 === mv) { h2--; msg = `<span class="g">${pick(WIN[i])}</span>`; play('mile'); } else { h1--; msg = `<span class="r">${pick(LOSE)} ${name.split(' ')[0]} a choisi : ${DU[a][mv]}.</span>`; play('ko'); Art.P.shake = 5; } step(); }); const l = $('#low'); if (l) l.onclick = () => { low = 0; h2 -= 1; E.fx('s+12'); msg = '<span class="or">Tu glisses une photo sur le pupitre. Un blanc. Un très long blanc.</span>'; play('mile'); step(); }; };
    const step = () => { if (h1 <= 0 || h2 <= 0) { const w = h2 <= 0, r = E.duelEnd(w, ok, ko, name); play(w ? 'up' : 'fall'); if (w) burst(30); if (r.rung !== undefined) { show(`<h2 class="${w ? 'g' : 'r'}" style="font-size:26px">${w ? 'Victoire' : 'Défaite'}</h2><p class="txt" style="margin-top:8px">${w ? `${esc(name)} te serre la main, du bout des doigts. Le titre t’attend.` : 'Ce n’est pas fini : tu peux retenter tout de suite. Ta popularité a pris un coup.'}</p><div class="chs"><button class="px go" id="ok">Continuer</button></div>`, 1); $('#ok').onclick = () => { close(); if (w && E.goals().every(x => x.ok)) { const q = E.rise(); if (q) return rung(q); } go('pou'); check(); }; return; } if (r.t) { result({ t: r.t, out: r.out, ok: w }, w ? 'Victoire' : 'Défaite'); return; } showEv(E.next()); return; } roll(); ren(); };
    roll(); ren();
  }
  /* ---------- Changement de titre ---------- */
  const PHR = ['On te salue avant que tu ne salues.', 'Quelqu’un a déjà commandé la plaque.', 'Le café est offert. Désormais, il le sera toujours.', 'Tu relis ton propre nom deux fois.', 'Mémé garde l’article dans une boîte à biscuits.', 'Le fauteuil est trop grand. Tu grandiras.', 'On se lève quand tu entres. C’est gênant, puis non.', 'La rue est la même. C’est toi qui la vois d’en haut.'];
  function rung(r) {
    const a = E.act(); view = a; play('up'); Art.P.shake = 10; burst(60); avaK = ''; if (r.act) { cam = camT = 0; }
    const i = S.rung, fin = i === 44 && !r.deg; let h = `<p class="tag" style="text-align:center">${r.deg ? 'Ascension' : r.act ? 'Nouvel acte : ' + ACTS[a].n : 'Nouveau titre'}</p><canvas id="big" class="px" style="width:132px;height:132px;margin:12px auto"></canvas><h2 class="or" style="text-align:center;font-size:28px">${r.deg ? 'Rang divin ' + (S.deg + 1) : RUNGS[i]}</h2>`;
    if (r.deg) h += `<p class="txt" style="text-align:center;margin-top:8px">${esc(Gen.cap(Gen.nom(Math.random, 8)))} et ses mille galaxies te reconnaissent. Revenus ×1,6, héritage +${4 + S.deg}.</p>`;
    else if (fin) { const f = FINS[S.voies.find(v => VX[v].a === 8)] || FINS.r8; const nw = !S.fins[f[0]]; S.fins[f[0]] = 1; h += `<p class="txt" style="margin-top:8px"><b class="or">${f[0]}</b><br>${f[1]}</p><p class="m" style="margin-bottom:12px">Fin ${Object.keys(S.fins).length} sur 5${nw ? ', découverte à l’instant' : ''}. Rien ne t’oblige à t’arrêter : il y a d’autres rangs, d’autres univers, d’autres vies.</p>`; }
    else h += `<p class="txt" style="text-align:center;margin-top:8px">${PHR[i % PHR.length]}</p><div class="card px biz" style="grid-template-columns:66px 1fr"><div class="th"></div><div><small>Nouvelle affaire</small><b>${BIZ[i].n}</b><small>${BIZ[i].d}</small></div></div>`;
    h += `<div class="chs"><button class="px go" id="ok">Continuer</button></div>`; show(h, 1); draw($('#big'), meFace(a)); const th = box.querySelector('.th'); if (th) { const c = document.createElement('canvas'), s = Art.thumb(i, 1); c.width = s.width; c.height = s.height; c.getContext('2d').drawImage(s, 0, 0); th.append(c); }
    $('#ok').onclick = () => { close(); tuto(7); go('aff'); achv(); const nv = E.needVoie(); if (nv && nv.length) voie(nv); else check(); save(); };
  }
  const check = () => { if (busy || S.dig) return; if (S.sus >= 100 && !S.forced) E.fallTo('chute'); if (S.forced) { play('fall'); Art.P.shake = 16; showEv(E.next()); } };
  const achv = () => { const l = E.checkAch(); if (l.length) { toast(`Succès : ${l.map(a => a.n).join(', ')}`); play('mile'); } };
  $('#dos').onclick = () => { play('tap'); dossier(); };

  /* ---------- Tutoriel ---------- */
  const TU = ['Quatre euros, c’est le prix de ta première ferraille. Achète-la.', 'Touche son image pour la faire tourner. Et touche la rue : chaque coup rapporte.', 'Continue jusqu’au niveau 10 : à chaque palier, elle rapporte le double.', 'Bouton rouge : un dossier t’attend. Tes choix te suivront.', 'Engage un gérant : l’affaire tournera toute seule.', 'Va dans Pouvoir : il te reste peut-être peu avant ton premier titre.', 'Quand tout est coché, prends le titre. C’est comme ça qu’on monte.'];
  const tuto = n => { if (S.tuto < 7 && n > S.tuto) { S.tuto = n; hintR(); } };
  const hintR = () => { const H = $('#hint'); if (!ready || busy || S.tuto >= 7 || tab !== 'aff') { H.hidden = true; return; } H.hidden = false; H.innerHTML = '<canvas></canvas><span></span>'; draw(H.firstChild, Art.face(NPC.odette.p)); H.lastChild.textContent = TU[S.tuto]; };

  /* ---------- Menu ---------- */
  $('#set').onclick = () => {
    if (busy) return; const f = () => {
      show(`<h2 class="or" style="font-size:25px;margin-bottom:10px">Menu</h2><div class="chs"><button class="px ${S.opt.snd ? 'on' : ''}" id="o1">Sons : ${S.opt.snd ? 'oui' : 'non'}</button><button class="px ${S.opt.mus ? 'on' : ''}" id="o2">Musique : ${S.opt.mus ? 'oui' : 'non'}</button><button class="px" id="o3">Copier ma sauvegarde</button><button class="px" id="o4">Restaurer une sauvegarde</button><textarea id="ta" hidden aria-label="Code de sauvegarde"></textarea><button class="px ok" id="o5" hidden>Valider ce code</button><p class="m">${num(S.st.dos)} dossiers, ${num(S.st.taps)} touches, ${Math.floor(S.st.time / 3600)} h ${Math.floor(S.st.time / 60) % 60} min de jeu.<br>${Object.keys(S.ever).length} histoires écrites vues sur ${Object.keys(EV).length}.</p><button class="px ko" id="o6">Tout effacer</button><button class="px go" id="o7">Fermer</button></div>`, 1);
      $('#o1').onclick = () => { S.opt.snd ^= 1; f(); play('ok'); }; $('#o2').onclick = () => { S.opt.mus ^= 1; boot(); f(); };
      const code = () => btoa(unescape(encodeURIComponent(JSON.stringify(S)))); $('#o3').onclick = () => { save(); const t = $('#ta'); t.hidden = false; t.value = code(); t.select(); const d = () => toast('Le code est là : garde-le dans une note.'); navigator.clipboard ? navigator.clipboard.writeText(t.value).then(() => toast('Copiée. Colle-la dans une note.'), d) : d(); };
      $('#o4').onclick = () => { const t = $('#ta'); t.hidden = false; t.value = ''; t.placeholder = 'Colle ton code ici'; $('#o5').hidden = false; t.focus(); }; $('#o5').onclick = () => { let o = null; try { o = load(decodeURIComponent(escape(atob($('#ta').value.trim())))); } catch (e) { } if (!o) { toast('Ce code n’est pas valable.', 'bad'); return; } E.S = o; S = E.S; newLife('Sauvegarde restaurée.'); view = E.act(); go('aff'); };
      $('#o6').onclick = () => ask('Tout effacer ?', 'Dynasties, talents, succès : tout disparaît. Il n’y a pas de retour possible.', 'Oui, tout effacer', () => { const o = S.opt; E.S = E.fresh({ opt: o }); S = E.S; ready = false; ls.set(KEY, ''); title(); }); $('#o7').onclick = close;
    }; f();
  };

  /* ---------- Scène ---------- */
  const sc = $('#sc'), cv = $('#cv'); let ptr = {};
  const size = () => { const r = sc.getBoundingClientRect(), d = window.devicePixelRatio || 1, k = Math.max(1, Math.round(r.width * d / 300)); cv.width = Math.max(120, Math.round(r.width * d / k)); cv.height = Math.min(Art.H, Math.max(100, Math.round(r.height * d / k))); camT = clampC(camT); };
  const clampC = x => Math.max(0, Math.min(Art.W - cv.width, x)); new ResizeObserver(size).observe(sc); size();
  const coin = (x, y, n = 3, c) => { for (let i = 0; i < n; i++) Art.P.coins.push({ x, y, vx: (Math.random() - .5) * 2.6, vy: -1.5 - Math.random() * 2, l: 34, c }); };
  const burst = n => { for (let i = 0; i < n; i++) Art.P.coins.push({ x: Math.random() * cv.width, y: Art.H - cv.height + 40 + Math.random() * 60, vx: (Math.random() - .5) * 3, vy: -Math.random() * 3, l: 50, c: ['#f2c14e', '#ff8a78', '#7fe8a6', '#c3a6ff'][i % 4] }); };
  const float = (x, y, t, c) => { const d = document.createElement('div'); d.className = 'fl'; d.textContent = t; d.style.left = Math.max(4, Math.min(sc.clientWidth - 90, x - 26)) + 'px'; d.style.top = y - 26 + 'px'; if (c) d.style.color = c; sc.append(d); setTimeout(() => d.remove(), 800); if (sc.querySelectorAll('.fl').length > 14) sc.querySelector('.fl').remove(); };
  sc.addEventListener('pointerdown', e => {
    if (!ready || e.target.closest('#lieu')) return; e.preventDefault(); boot(); const r = sc.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, X = x / r.width * cv.width, Y = y / r.height * cv.height + Art.H - cv.height; ptr[e.pointerId] = { x: e.clientX, c: camT };
    if (S.dig) { S.dig.n++; play('dig'); coin(cv.width / 2, 176, 2, '#8a8078'); Art.P.shake = 3; hop = 3; if (S.dig.n >= S.dig.tot) { S.forced = S.dig.id; S.dig = null; play('up'); setTimeout(check, 250); } return; }
    if (gold && Math.abs(X + cam - gold.x) < 22 && Math.abs(Y - gold.y) < 22) { grab(x, y); return; }
    const v = E.tap(); play('tap'); hop = 5; coin(X, Y, 3); float(x, y, '+' + eur(v)); const i = Art.slotAt(X, cam); if (i >= 0 && Y > 70) { const b = view * 5 + i; if (S.lv[b] && !S.mg[b]) E.start(b); }
  });
  sc.addEventListener('pointermove', e => { const p = ptr[e.pointerId]; if (!p) return; const d = p.x - e.clientX; if (Math.abs(d) > 7) camT = cam = clampC(p.c + d / sc.clientWidth * cv.width); }); for (const k of ['pointerup', 'pointercancel', 'pointerleave']) sc.addEventListener(k, e => delete ptr[e.pointerId]);
  $('#prev').onclick = () => { view = Math.max(0, view - 1); cam = camT = 0; play('tap'); if (tab === 'aff') tabAff(); }; $('#nxt').onclick = () => { view = Math.min(E.act(), view + 1); cam = camT = 0; play('tap'); if (tab === 'aff') tabAff(); };
  function grab(x, y) { gold = null; S.st.gold++; const k = Math.random(); play('mile'); burst(26); let t; if (k < .45) { const g = 90 * E.ref(); E.earn(g, 1); t = '+' + eur(g); } else if (k < .7) { S.ferT = 12; t = 'Ferveur !'; } else if (k < .9) { t = outTxt(E.fx('i+5')); } else { t = outTxt(E.fx('s-15 p+4')); } float(x, y, t, '#fff'); toast('Valise volante attrapée : ' + t); achv(); }
  Object.assign(E.on, { mile: (i, n) => { play('mile'); burst(16); toast(`${BIZ[i].n}, niveau ${n} : revenus ×2.`); achv(); }, ferveur: () => { play('up'); Art.P.shake = 6; }, toast });

  /* ---------- Boucle ---------- */
  let lt = performance.now(), fr = 0, acc = 0, slow = 0;
  function loop(now) {
    requestAnimationFrame(loop); const dt = Math.min(1, (now - lt) / 1000); acc += dt; lt = now; if (acc < 1 / 32) return; const d = acc; acc = 0; T += d * 42; fr++; if (hop > 0) hop -= .8;
    if (ready) { E.tick(d); cam += (camT - cam) * .16; if (Math.abs(camT - cam) < .5) cam = camT; if (!gold && !S.dig && !busy) { goldIn -= d; if (goldIn < 0) { gold = { x: cam - 16, y: 104 + Math.random() * 34, l: 15 }; goldIn = 45 + Math.random() * 55; } } else if (gold) { gold.x += d * 26; gold.l -= d; if (gold.l < 0) gold = null; } hud(); if (tab === 'aff') { bars(); if (fr % 5 === 0) upAff(); } else if (tab === 'pou' && fr % 9 === 0 && !busy) upPou(); if (fr % 40 === 0 && !busy) check(); }
    else cam = (Math.sin(T * .002) * .5 + .5) * (Art.W - cv.width);
    if (!document.hidden) { const lv = S.lv.slice(view * 5, view * 5 + 5), sum = lv.reduce((a, b) => a + b, 0); Art.frame(cv, { a: view, lv: ready ? lv : [30, 1, 80, 30, 80], cam, t: T | 0, pop: ready ? Math.min(16, 3 + sum / 22 + S.pop / 25 | 0) : 9, me: meCol(), hop: Math.max(0, hop) | 0, fall: S.dig ? S.dig.sc : fallSc, dig: S.dig ? S.dig.n / S.dig.tot : null, ferv: S.ferT > 0, gold }); }
  }

  /* ---------- Écran titre ---------- */
  const HC = ['#3a2a22', '#1e1a22', '#8a5a2a', '#d9b36a', '#b5442f', '#8a8a95', '#4a6ac0', '#e07ab0'], HS = [1, 0, 2, 3, 4, 10, 6, 11, 5];
  function title() {
    view = 0; mod.onclick = null; const L = S.look; const f = () => {
      const old = $('#nm')?.value; show(`<div id="logo">QUATRE EUROS<span>De Decazeville à l’infini</span></div><canvas id="big" class="px" style="width:120px;height:120px;margin:0 auto 12px"></canvas><input id="nm" class="px" maxlength="16" placeholder="Ton prénom" autocomplete="off" style="width:calc(100% - 6px);text-align:center">${[['sk', 'Peau'], ['h', 'Coiffure'], ['hc', 'Couleur']].map(([k, l]) => `<div class="pick"><button class="px" data-k="${k}" data-d="-1" aria-label="${l}, précédent">◄</button><span>${l}</span><button class="px" data-k="${k}" data-d="1" aria-label="${l}, suivant">►</button></div>`).join('')}<div class="chs"><button class="px go" id="ok" style="font-size:22px">Commencer</button></div>`, 1); if (old) $('#nm').value = old; draw($('#big'), meFace(0));
      box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k, l = k === 'sk' ? [0, 1, 2, 3, 4] : k === 'h' ? HS : HC, i = l.indexOf(L[k]); L[k] = l[(i + +b.dataset.d + l.length) % l.length]; f(); });
      $('#ok').onclick = () => { S.nom = $('#nm').value.trim().slice(0, 16); ready = true; boot(); play('up'); cam = camT = 0; avaK = ''; go('aff'); hud(); showEv({ ...EV.intro, ch: EV.intro.ch.map(c => ({ ...c })) }); save(); };
    }; f();
  }
  const start = d => {
    const o = load(ls.get(KEY)) || (d && d.s ? load(d.s) : null); if (o) { E.S = o; S = E.S; ready = true; view = E.act(); go('aff'); hud(); back(); if (S.dig) { } check(); hintR(); const nv = E.needVoie(); if (!busy && nv && nv.length) voie(nv); } else { E.S = E.fresh(); S = E.S; go('aff'); title(); }
    requestAnimationFrame(loop);
  };
  const H = window.claude && window.claude.hot; if (H && H.snapshot) H.snapshot(() => ({ s: ready ? JSON.stringify(S) : '' })); if (H && H.ready) H.ready(start); else start((H && H.data) || {});
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && self === top) navigator.serviceWorker.register('sw.js').catch(() => { });
  window.__jeu = { E, get S() { return S; }, go, showEv, rung, duel, dossier, set view(v) { view = v; }, close, set T(v) { T = v; } };
}
