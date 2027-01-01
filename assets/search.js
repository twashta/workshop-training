/* The search box on every page. It reads the same content.js files as the pages, so a changed line is found at once.
   There is no index to rebuild. Words that mean the same are in SAME: add a line when people search with another word. */
const SAME = ['plate bed buildplate platform', 'clog clogged jam jammed block blocked blockage unclog', 'colour color colours', 'film skin sheet', 'burn burnt scorch brown melt melted', 'fume smell smoke gas toxic', 'speed fast quick slow', 'wifi internet network online offline connection connect',
  'string stringing hair thread', 'warp warping lift curl corner', 'level levelling leveling calibrate calibration', 'slice slicer slicing', 'usb drive pendrive', 'time long duration hour minute', 'stick adhesion adhere loose', 'noise sound loud', 'clean wash wipe', 'buy need kit shopping', 'temperature temp hot heat degree',
  'mirror mirrored flip flipped backward reverse reversed', 'video tutorial film watch', 'lesson course learn training', 'shortcut key keyboard hotkey', 'emergency abort stop', 'glove ppe protection', 'repeat loop batch many multiple copy', 'filament material plastic', 'spool reel roll', 'oil grease lubricate lubrication', 'sell selling commercial licence license business',
  'virus malware trojan antivirus', 'install setup installation', 'aim position place align', 'cut cutting', 'engrave engraving carve', 'big large size dimension', 'remove take off detach', 'strong strength tough stronger', 'dry drying damp moisture wet humidity', 'alcohol ipa isopropyl', 'cure curing harden uv', 'waste purge poop flush', 'error message fault problem fail failed', 'hole holes', 'screen display lcd', 'phone mobile', 'price cost money', 'store storage keep', 'danger dangerous safety safe risk'].map(g => g.split(' '));
const STOP = new Set('a an the to of in on at is are was be do does did doing i my me we our you your it its and or for with how what why when where which who can could should would this that these those from by as if there here have has had get got please tell about into so then than not no dont doesnt isnt wont am im make made want use using used show find see'.split(' '));
const TRY = { home: ['PETG', 'nozzle clogged', 'no PVC', 'levelling', 'Power2', 'selling prints'], laser: ['Power2', 'not cut through', 'mirrored text', 'FirstDoInside', 'user code', 'no PVC'], a1: ['PETG', 'nozzle clogged', 'red light', 'first layer', 'change filament', 'Wi-Fi'], studio: ['stronger part', 'hide the seam', 'support', 'infill', 'magnet', 'selling prints'], photon: ['exposure', 'levelling', 'sticky part', 'alcohol', 'USB drive', 'skin'] };

const fold = s => bare(s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’'_]/g, '').replace(/wi-fi/gi, 'wifi');
const words = s => { const o = new Set(); for (const w of fold(s).match(/[\p{L}\p{N}]+(?:\.\p{N}+)?/gu) || []) { o.add(w.toLowerCase()); const p = w.split(/(?<=[a-z])(?=[A-Z])|(?<=[A-Za-z])(?=\d)|(?<=\d)(?=[A-Za-z])/); if (p.length > 1) p.forEach(x => x.length > 1 && o.add(x.toLowerCase())); } return o; };
const stem = w => { if (w.length < 4) return w; let s = w.replace(/(ings?|edly|ed|ies|es|ly|er|est|s)$/, ''); if (s.length < 3) return w; if (/([bdglmnprt])\1$/.test(s)) s = s.slice(0, -1); return s.replace(/e$/, ''); };
const near = (a, b, max) => { if (Math.abs(a.length - b.length) > max) return false; let p = Array.from({ length: b.length + 1 }, (_, i) => i), pp; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], pp[j - 2] + 1); } pp = p; p = c; } return p[b.length] <= max; };
const KIN = new Map(); SAME.forEach((g, i) => g.forEach(w => { const k = stem(w); KIN.set(k, [...(KIN.get(k) || []), i]); }));

const LIST_ALL = [], WORDS = new Map();
function learn(e) {
  const n = LIST_ALL.push(e) - 1, put = (s, w) => { for (const x of words(s)) { const m = WORDS.get(x) || WORDS.set(x, new Map()).get(x); m.set(n, Math.max(m.get(n) || 0, w)); } };
  put(e.t, 10); put(e.find || '', 6); put(e.s || '', 5); put(e.body || '', 2.2); put(e.group || '', 1.6); e.flat = ' ' + [...fold(e.t).toLowerCase().match(/[\p{L}\p{N}.]+/gu) || []].join(' ') + ' ';
}
/* the answer shown in the result itself */
const answer = it => it.set ? `${it.set}: ${it.from ? it.from + ' → ' : ''}${it.to} (${it.tab})` : it.noz ? `Nozzle ${it.noz} °C, plate ${it.bed} °C. AMS lite: ${it.lite === 'dry' ? 'only when dry' : it.lite}` : it.k ? it.k.join(' · ') : it.do && !it.s ? it.do[0] : [it.s, it.v && (it.view.id === 'settings' ? 'Factory value ' + it.v : it.v)].filter(Boolean).join('. ') || it.more || '';
const kindOf = it => it.yt ? (it.b ? 'Lesson ' : 'Video ') + clock(it.len) : it.view.id === 'safety' ? 'Safety' : it.at !== undefined ? 'Video ' + clock(it.at) : it.block.look === 'steps' ? 'Step' : bare(it.view.t);

let ready;
const load = () => ready ||= (async () => {
  const need = ['home', ...COURSES.map(c => c.dir)].filter(d => !SITE[d]);
  await Promise.all(need.map(d => new Promise(done => { const s = document.createElement('script'); s.src = UP + (d === 'home' ? '' : d + '/') + 'content.js'; s.onload = s.onerror = done; document.head.append(s); })));
  for (const c of COURSES) learn({ t: c.title, s: c.does, find: c.find + ' ' + c.tab, url: pageOf(c.dir), c, kind: 'Machine', pic: SITE[c.dir]?.views.find(v => v.pic)?.pic, boost: 1.15 });
  for (const [dir, s] of Object.entries(SITE)) for (const v of s.views) {
    const c = courseOf(dir), page = pageOf(dir), to = v.go ? (v.go[0] === '#' ? page : UP + (dir === 'home' ? '' : dir + '/') + v.go) : `${page}#${v.id}`;
    learn({ t: v.t, s: v.hint || v.note || '', find: v.find, url: to, c, dir, kind: 'Topic', pic: v.pic || v.art || 'dlink', boost: 1.12 });
    for (const b of v.blocks || []) if (b.h && (b.html || v.tabs)) learn({ t: b.h, s: b.hint || bare(v.t), find: b.find, url: `${page}#${v.id}${v.tabs ? '/' + b.id : ''}`, c, dir, kind: 'Topic', pic: v.pic || v.art || 'dlink', boost: 1.05 });
    for (const b of v.blocks || []) if (b.link) learn({ t: b.link[1], s: bare(v.t), url: b.link[0], c, dir, kind: 'Link', pic: 'dlink', boost: .9 });
    for (const b of v.blocks || []) if (b.text) learn({ t: b.h || v.t, s: b.text, url: `${page}#${v.id}`, c, dir, kind: bare(v.t), pic: 'dlink', boost: .7 });
  }
  for (const m of SITE.home?.make || []) learn({ t: m.t, s: m.s, find: 'make which machine do i need miniature', url: UP + m.go, c: courseOf(m.go.split('/')[0]), kind: 'What to make', pic: m.pic, boost: .95 });
  for (const it of ITEMS) {
    const c = courseOf(it.course), h = href(it);
    learn({ t: bare(it.t), s: bare(answer(it)), find: it.find, group: bare(it.view.t + ' ' + (it.block.h || '') + ' ' + c.tab + ' ' + c.title), body: [it.s, it.more, it.tip, (it.do || []).join(' '), (it.b || []).join(' '), (it.facts || []).flat().join(' '), it.by, Array.isArray(it.at) ? it.at.map(a => a[1]).join(' ') : '', it.v, it.when, it.link?.[1], it.only && (it.only === 'lite' ? 'AMS lite' : 'box AMS'), it.flag && FLAG[it.flag], it.set, it.tab].filter(Boolean).join(' '),
      url: it.go && !it.more ? (/^https?:/.test(it.go) ? it.go : it.go[0] === '#' ? pageOf(it.course) + it.go : UP + (it.course === 'home' ? '' : it.course + '/') + it.go) : pageOf(it.course) + at(it), c, dir: it.course, kind: kindOf(it), it, boost: it.view.id === 'sources' ? .7 : it.view.id === 'safety' ? 1.1 : it.at !== undefined && !it.yt ? .8 : it.yt ? .9 : 1 });
  }
  for (const t of await ours() || []) for (const r of t.rows) learn({ t: r[0], s: t.head.slice(1).map((h, i) => r[i + 1] && `${h} ${r[i + 1]}`).filter(Boolean).join(', '), group: t.h, find: 'our settings worked team', url: pageOf('home') + '#ours', c: courseOf('home'), kind: 'Our settings', pic: 'hnote', boost: 1.1 });
})();

/* how well does a word on the site fit a typed word? */
function fits(q, again) {
  const sq = stem(q), kin = KIN.get(sq) || [], out = new Map(); let good = false;
  for (const w of WORDS.keys()) {
    const sw = stem(w); let f = 0;
    if (w === q) f = 1; else if (sw === sq) f = .92; else if (q.length > 1 && w.startsWith(q)) f = .72 + .2 * q.length / w.length; else if (kin.length && (KIN.get(sw) || []).some(k => kin.includes(k))) f = .55; else if (q.length > 2 && w.includes(q)) f = .45;
    if (f) { out.set(w, f); good ||= f > .5; }
  }
  /* a typing mistake: find the closest real word and use that instead */
  if (!good && q.length > 3 && !again) for (const max of q.length > 4 ? [1, 2] : [1]) { const c = [...WORDS].filter(([w]) => w.length > 3 && near(q, w, max)).sort((a, b) => (b[0].slice(0, 2) === q.slice(0, 2)) - (a[0].slice(0, 2) === q.slice(0, 2)) || b[1].size - a[1].size)[0]; if (c) { fits(c[0], true).forEach((f, w) => out.set(w, Math.max(out.get(w) || 0, f * .85))); break; } }
  return out;
}
function search(text, only) {
  let toks = [...new Set((fold(text).toLowerCase().match(/[\p{L}\p{N}]+(?:\.\p{N}+)?/gu) || []))]; const key = toks.filter(w => !STOP.has(w)); if (key.length) toks = key; if (!toks.length) return [];
  const F = toks.map(q => fits(q)), S = new Map(), often = toks.map(() => new Set());
  F.forEach((m, i) => m.forEach((f, w) => WORDS.get(w).forEach((v, n) => { const a = S.get(n) || S.set(n, Array(toks.length).fill(0)).get(n); a[i] = Math.max(a[i], v * f); if (f > .5) often[i].add(n); })));
  /* a rare word such as "sticky" says more than a common one such as "part" */
  const rare = often.map(s => Math.log(1 + LIST_ALL.length / Math.max(1, s.size))), total = rare.reduce((a, b) => a + b, 0), phrase = ' ' + (fold(text).toLowerCase().match(/[\p{L}\p{N}.]+/gu) || []).join(' ');
  let R = []; for (const [n, a] of S) {
    const e = LIST_ALL[n], cover = a.reduce((x, v, i) => x + (v ? rare[i] : 0), 0) / total; if (cover < .5 || only && e.c.dir !== only) continue;
    let s = a.reduce((x, v, i) => x + v * rare[i], 0) / total * cover ** 1.3; if (e.flat === phrase + ' ') s += 7; else if (e.flat.startsWith(phrase)) s += 3.5; else if (e.flat.includes(phrase)) s += 2;
    R.push({ e, s: s * (e.boost || 1) * (e.dir === HERE && HERE !== 'home' ? 1.12 : 1) });
  }
  R.sort((x, y) => y.s - x.s || x.e.t.length - y.e.t.length); if (toks.length > 1 && R.length) R = R.filter(r => r.s > R[0].s * .2); R.marks = new Set(F.flatMap(m => [...m.keys()])); return R;
}
const lit = (s, marks) => esc(s).replace(/[\p{L}\p{N}]+(?:\.\p{N}+)?/gu, w => marks.has(w.toLowerCase()) ? `<mark>${w}</mark>` : w);
/* if the words are only in the details, show that part instead of the short line */
function line(e, marks) {
  const has = s => [...words(s)].some(w => marks.has(w)); let s = e.s || '';
  if (!has(e.t) && !has(s) && e.it) { const p = [...(e.it.do || []), ...(e.it.b || []), e.it.more, e.it.tip, ...(e.it.facts || []).map(f => f.join(': ')), ...(Array.isArray(e.it.at) ? e.it.at.map(a => `${clock(a[0])} ${a[1]}`) : [])].filter(Boolean).map(bare).find(has); if (p) s = p; }
  if (s.length > 120) { const i = s.toLowerCase().search(new RegExp('(' + [...marks].filter(m => m.length > 2).map(m => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')')) ; const a = i > 70 ? s.lastIndexOf(' ', i - 30) + 1 : 0; s = (a ? '… ' : '') + s.slice(a, a + 112).replace(/\s\S*$/, '') + ' …'; }
  return lit(s, marks);
}

document.querySelectorAll('.find').forEach(box => {
  box.insertAdjacentHTML('beforeend', `<label for="q">${IC.lens}<span class="sr">Search everything</span></label><input id="q" type="search" placeholder="Search everything" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-controls="hits"><span class="slash" aria-hidden="true">/</span><button type="button" class="wipe" hidden aria-label="Clear the search">×</button><div class="hits" id="hits" hidden></div><div class="sr" role="status" id="found"></div>`);
  const q = box.querySelector('input'), hits = box.querySelector('.hits'), wipe = box.querySelector('.wipe'), look = document.body.className.split(' ').find(k => TRY[k]) || 'home'; let all = false, who = '';
  const close = () => { hits.hidden = true; document.body.classList.remove('seeking'); };
  const show = () => { hits.hidden = false; document.body.classList.add('seeking'); };
  const suggest = () => { hits.innerHTML = `<div class="try" style="padding:6px"><span class="soft">Try</span>${TRY[look].map(t => `<button type="button" data-try="${t}">${t}</button>`).join('')}</div>`; $('found').textContent = ''; };
  const run = () => {
    const text = q.value.trim(); wipe.hidden = !q.value; if (!text) { who = ''; suggest(); return show(); }
    const every = search(text), R = who ? every.filter(r => r.e.c.dir === who) : every, n = d => every.filter(r => r.e.c.dir === d).length, shown = all ? R.slice(0, 80) : R.slice(0, 7);
    const groups = [...COURSES, courseOf('home')].filter(c => n(c.dir));
    hits.innerHTML = !every.length ? `<p class="none">Nothing found for <b>${esc(text)}</b>. Try one simple word, such as <b>nozzle</b> or <b>resin</b>.</p>` : `${groups.length > 1 ? `<div class="who" role="group" aria-label="Show only">${[{ dir: '', tab: 'All', color: '' }, ...groups].map(c => `<button type="button" data-who="${c.dir}" aria-pressed="${who === c.dir}">${c.color ? `<i style="--c:${c.color}"></i>` : ''}${c.tab} ${c.dir ? n(c.dir) : every.length}</button>`).join('')}</div>` : ''}
      <ul>${shown.map(({ e }) => `<li><a class="hit ${e.c.look}" href="${e.url}"${ext(e.url)}><span class="pic">${e.it ? art(e.it) : pic(e.pic)}</span><b>${lit(e.t, every.marks)}</b><span class="a">${line(e, every.marks)}<br><small style="--c:${e.c.color}"><i></i>${e.c.tab} · ${e.kind}</small></span></a></li>`).join('')}</ul>${R.length > shown.length && !all ? `<button type="button" class="more">Show all ${R.length}</button>` : ''}`;
    $('found').textContent = every.length + ' results'; show();
  };
  const go = async () => { await load(); run(); };
  q.addEventListener('focus', () => { all = false; go(); }); q.addEventListener('input', () => { all = false; who = ''; go(); });
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-try]'), w = e.target.closest('[data-who]'), h = e.target.closest('.hit');
    if (t) { q.value = t.dataset.try; go(); q.focus(); } else if (w) { who = w.dataset.who; all = false; run(); hits.scrollTop = 0; hits.querySelector(`[data-who="${who}"]`)?.focus(); } else if (e.target.closest('.more')) { const k = hits.querySelectorAll('.hit').length; all = true; run(); hits.querySelectorAll('.hit')[k]?.focus(); } else if (e.target.closest('.wipe')) { q.value = ''; q.focus(); run(); }
    else if (h) { close(); q.blur(); if (h.pathname === location.pathname && h.hash === location.hash && h.hash) { e.preventDefault(); route(); } }
  });
  box.addEventListener('keydown', e => {
    const L = [...hits.querySelectorAll('.hit')], i = L.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && L.length) { e.preventDefault(); (L[i + 1] || L[0]).focus(); } else if (e.key === 'ArrowUp' && i >= 0) { e.preventDefault(); (i ? L[i - 1] : q).focus(); }
    else if (e.key === 'Enter' && e.target === q) { e.preventDefault(); load().then(() => { run(); hits.querySelector('.hit')?.click(); }); } else if (e.key === 'Escape') { e.preventDefault(); close(); q.blur(); }
  });
  document.addEventListener('pointerdown', e => { if (!box.contains(e.target)) close(); });
  document.addEventListener('click', e => { const t = e.target.closest('[data-ask]'); if (t) { q.value = t.dataset.ask; q.focus(); go(); } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !hits.hidden) close(); if ((e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) || e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) && !$('popup')?.open) { e.preventDefault(); q.focus(); q.select(); } });
});
(window.requestIdleCallback || (f => setTimeout(f, 700)))(() => load(), { timeout: 2500 });
