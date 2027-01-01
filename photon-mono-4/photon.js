const ease = k => k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
const pause = (ms, fn = () => {}) => new Promise(done => { if (calm.matches) { fn(1); return setTimeout(done, 30); } const t0 = performance.now(); const f = t => { const k = Math.min(1, Math.max(0, (t - t0) / ms)); fn(k); k < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); });
const hhmm = s => { const m = Math.round(s / 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };

/* ---------- 1. the picture at the top: one layer, at real speed ---------- */
{
  const FILM = 430, T = 7, W = [...Array(5).fill(168), ...Array(2).fill(140), ...Array(11).fill(104), ...Array(5).fill(146), ...Array(4).fill(-146)];  /* a chess rook, base first. A negative width has two gaps */
  const s = { n: 13, lift: 0, bow: 0, light: 0, busy: false, run: false };
  const LAB = [['Plate', 446, 300, 236], ['Part', 400, 340, 292], ['Resin', 486, 400, 360], ['Clear film', 486, 430, 408], ['Screen', 490, 441, 456], ['UV light', 470, 510, 510]];  /* label, where it points, height of the text */
  const parts = w => w > 0 ? [[-w / 2, w]] : [[w / 2, -w * .24], [w * .12, -w * .24], [-w / 2 + w * .24, -w * .24]];
  $('one').innerHTML = `
    <path d="M70 42a24 24 0 0 1 24-24h432a24 24 0 0 1 24 24v404H70z" fill="#3a2400" opacity=".3"/><path d="M94 18h432a24 24 0 0 1 24 24v8H70v-8a24 24 0 0 1 24-24z" fill="#3a2400" opacity=".3"/><path d="M92 70v300" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".28"/>
    <rect x="492" y="40" width="34" height="406" fill="#566068"/><rect x="492" y="40" width="11" height="406" fill="#828d95"/><path d="M509 44v400" stroke="#d5dbdf" stroke-width="5" stroke-dasharray="3 3"/>
    <g id="arm"><path d="M300-52h212v26H300z" fill="#333b41"/><path d="M300-52h212v7H300z" fill="#515c64"/><rect x="474" y="-64" width="46" height="50" rx="5" fill="#2b3237"/><path d="M290-40h60v28h-60z" fill="#21272b"/><circle cx="302" cy="-26" r="5" fill="#8b959c"/><circle cx="338" cy="-26" r="5" fill="#8b959c"/><path d="M204-14h232l10 14H194z" fill="#e6eaec"/><path d="M320-14h116l10 14H320z" fill="#b9c2c8"/><g id="made"></g></g>
    <path d="M144 352h20v82h-20zM476 352h20v82h-20z" fill="#2b3237"/><path d="M144 352h6v82h-6zM476 352h6v82h-6z" fill="#515c64"/>
    <path d="M164 384h312v${FILM - 384}H164z" fill="#7488a0" opacity=".72"/><path d="M164 384h312v4H164z" fill="#a9bacb"/>
    <g id="glow"></g><path id="film" fill="none" stroke="#fff" stroke-width="3.5"/>
    <rect x="144" y="434" width="352" height="13" fill="#0a0d0f"/><g id="mask"></g>
    <path d="M56 447h508a14 14 0 0 1 14 14v124a14 14 0 0 1-14 14H56a14 14 0 0 1-14-14V461a14 14 0 0 1 14-14z" fill="#262d32"/><path d="M56 447h508a14 14 0 0 1 14 14v4H42v-4a14 14 0 0 1 14-14z" fill="#414b52"/>
    <path d="M160 458h320v108H160z" fill="#0d1113"/><path id="beam" d="M172 552h296l-12-94H184z" fill="#8a55ff"/>${Array.from({ length: 12 }, (_, i) => `<circle class="led" cx="${180 + i * 25.5}" cy="554" r="7" fill="#3c4750"/>`).join('')}
    <path d="M42 583h536" stroke="#ff5a2a" stroke-width="5"/>
    <g class="lab" font-weight="700" fill="#1e1300">${LAB.map(([t, x, y, ty], i) => `<path id="lab${i}" d="M${x} ${y}L596 ${ty}" stroke="#1e1300" stroke-width="2"/><circle id="dot${i}" cx="${x}" cy="${y}" r="4"/><text x="604" y="${ty + 8}">${t}</text>`).join('')}</g>`;
  const point = (i, x, y) => { $('lab' + i).setAttribute('d', `M${x} ${y}L596 ${LAB[i][3]}`); $('dot' + i).setAttribute('cx', x); $('dot' + i).setAttribute('cy', y); };
  function draw() {
    const y = FILM - s.n * T - T - s.lift; $('arm').setAttribute('transform', `translate(0 ${y})`);
    $('made').innerHTML = W.slice(0, s.n).map((w, i) => parts(w).map(([x, l]) => `<rect x="${320 + x}" y="${i * T}" width="${l}" height="${T + .6}" fill="#a9bccf"/><rect x="${320 + Math.max(x, 0)}" y="${i * T}" width="${Math.max(0, x + l - Math.max(x, 0))}" height="${T + .6}" fill="#7d91a8"/>`).join('')).join('');
    $('film').setAttribute('d', `M164 ${FILM + 1}Q320 ${FILM + 1 - s.bow * 2} 476 ${FILM + 1}`); $('beam').setAttribute('opacity', s.light * .8); document.querySelectorAll('.led').forEach(l => l.setAttribute('fill', s.light ? '#d9c6ff' : '#3c4750'));
    const p = parts(W[s.n] ?? 104); $('mask').innerHTML = s.light ? p.map(([x, l]) => `<rect x="${320 + x}" y="434" width="${l}" height="13" fill="#f3edff"/>`).join('') : ''; $('glow').innerHTML = s.light ? p.map(([x, l]) => `<rect x="${320 + x}" y="${FILM - T}" width="${l}" height="${T + 4}" fill="#b48cff"/>`).join('') : '';
    point(0, 446, y - 6); point(1, 320 + Math.abs(W[Math.max(0, Math.ceil(s.n / 2) - 1)]) / 2 - 4, y + Math.max(8, s.n * T / 2));
  }
  const tell = (i, t) => { document.querySelectorAll('#beat div').forEach((d, k) => d.classList.toggle('on', k === i)); if (t) $('what').textContent = t; };
  const fill = i => k => $('beat').children[i].style.setProperty('--k', k);
  async function layer() {
    if (s.busy) return; s.busy = true; if (s.n >= W.length) s.n = 0; [0, 1, 2, 3].forEach(i => fill(i)(0));
    s.light = 1; draw(); tell(0, 'UV light shines up through the screen. Where the screen is clear, one thin layer of resin turns solid.'); await pause(2800, fill(0));
    s.light = 0; s.n++; s.lift = -T; draw(); tell(1, 'The light goes off. The layer finishes hardening and the resin settles.'); await pause(1000, fill(1));
    tell(2, 'The plate lifts 6 mm. The layer peels off the clear film. You may hear a soft pop.'); await pause(1500, k => { fill(2)(k); const e = ease(k); s.lift = -T + 58 * e; s.bow = k < .28 ? k / .28 * 9 : Math.max(0, 9 * Math.cos((k - .28) * 30) * (1 - (k - .28) * 2.4)); draw(); }); s.bow = 0;
    tell(3, 'The plate goes back down, one layer higher than before. Fresh resin flows underneath.'); await pause(1500, k => { fill(3)(k); s.lift = 51 * (1 - ease(k)); draw(); });
    s.lift = 0; s.busy = false; draw();
    if (s.n >= W.length) { s.run = false; $('run').textContent = 'Keep printing'; tell(-1, 'Finished. The part hangs upside down from the plate, still wet with resin.'); } else if (!s.run) tell(-1, 'One layer done. A part 50 mm tall needs 1,000 of them.');
    if (s.run) layer();
  }
  $('step1').addEventListener('click', layer); $('run').addEventListener('click', () => { s.run = !s.run; $('run').textContent = s.run ? 'Stop after this layer' : 'Keep printing'; layer(); });
  draw();
}

/* ---------- 2. levelling trainer ---------- */
{
  const START = { page: 'menu', loose: false, paper: false, home: false, flat: false, pulled: false, tilt: 3.2, y: 150, px: 0, msg: '', bad: false, done: false }; let s = { ...START }, hints = true, busy = false;
  const STEPS = [
    ['loosen', 'Loosen the four screws on top of the plate, so that it can tilt.'],
    ['paper', 'Lay the levelling paper flat on the screen.'],
    ['tools', 'On the touchscreen, open Tools.'],
    ['movez', 'Open Move Z.'],
    ['home', 'Press the house. The plate comes down onto the paper.'],
    ['tighten', 'Press the plate flat with one hand and tighten all four screws, a little at a time.'],
    ['pull', 'Pull the paper. It should hardly move, on the left and on the right.'],
    ['zero', 'Press Z=0 to store this height.'],
    ['enter', 'Press Enter. The plate goes up by itself.']];
  /* the next useful step follows from what has been done so far, so the order of harmless steps does not matter */
  const next = () => s.done ? '' : !s.loose && !s.flat ? 'loosen' : !s.paper ? 'paper' : !s.home ? { menu: 'tools', tools: 'movez' }[s.page] || 'home' : !s.flat ? 'tighten' : !s.pulled ? 'pull' : { menu: 'tools', tools: 'movez', movez: 'zero', ask: 'enter' }[s.page];
  const CAN = { loosen: () => !s.loose && !s.flat, paper: () => !s.paper, tools: () => true, movez: () => true, home: () => s.loose && s.paper && !s.home, tighten: () => s.loose && s.home, pull: () => s.flat, zero: () => s.flat && s.pulled, enter: () => true };
  const WRONG = {
    home: () => s.home ? 'It is down already.' : !s.paper ? 'Stop. Without the paper, bare metal presses on the screen and can crack it.' : !s.loose ? 'Loosen the screws first. A tight plate cannot settle flat.' : '',
    zero: () => !s.home ? 'The printer answers: "Home first, then move z to bottom!" Press the house first.' : !s.flat ? 'The screws are still loose. The plate would move as soon as you let go.' : 'Check the paper first. If it slides out, this height is wrong.',
    tighten: () => !s.loose ? 'They are still tight.' : 'Not yet. First let the plate rest on the paper. If you tighten it in the air, it stays crooked.',
    pull: () => !s.paper ? 'There is no paper on the screen yet.' : !s.home ? 'The plate is not down yet.' : 'It slides out easily. The plate is not held flat yet.',
    loosen: () => s.flat ? 'Leave them tight now, or you must start again.' : 'They are loose already.', paper: () => 'The paper is in place already.',
  };
  const btn = (k, t, c = '') => `<button type="button" data-a="${k}" class="${c}">${t}</button>`;
  const PAGES = {
    menu: () => `<b>Menu</b><div class="c1">${btn('print', 'Print')}${btn('system', 'System')}${btn('tools', 'Tools')}</div>`,
    tools: () => `<b>Tools</b><div class="c2">${btn('movez', 'Move Z')}${btn('vat', 'Vat Cleaning')}${btn('exposure', 'Exposure')}${btn('status', 'Status')}</div><div class="c1" style="margin-top:9px">${btn('back', '<svg viewBox="0 0 24 24"><path d="M9 7L4 12l5 5M4 12h11a5 5 0 0 1 0 10"/></svg><span class="sr">Back</span>')}</div>`,
    movez: () => `<b>Move Z</b><div class="c3">${btn('mm', '0.1mm')}${btn('mm', '1mm')}${btn('mm', '10mm')}${btn('upz', '<svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7"/></svg><span class="sr">Up</span>')}${btn('downz', '<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg><span class="sr">Down</span>')}${btn('home', '<svg viewBox="0 0 24 24"><path d="M3 12l9-8 9 8M6 10v10h12V10"/></svg><span class="sr">Home</span>')}${btn('stopz', '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/></svg><span class="sr">Stop</span>')}${btn('zero', 'Z=0')}${btn('back', '<svg viewBox="0 0 24 24"><path d="M9 7L4 12l5 5M4 12h11a5 5 0 0 1 0 10"/></svg><span class="sr">Back</span>')}</div>`,
    ask: () => `<b>Move Z</b><p>Set this as the zero position?</p><div class="c2">${btn('enter', 'Enter')}${btn('back', 'Return')}</div>`,
  };
  $('lv').innerHTML = `
    <path d="M0 352h520v58H0z" fill="#262d32"/><path d="M0 352h520v9H0z" fill="#414b52"/><rect x="104" y="344" width="300" height="9" rx="2" fill="#101418"/><path d="M112 346h120l-6 4H108z" fill="#3f5a78"/>
    <rect x="452" y="24" width="32" height="328" fill="#566068"/><rect x="452" y="24" width="10" height="328" fill="#828d95"/><path d="M468 28v320" stroke="#d5dbdf" stroke-width="5" stroke-dasharray="3 3"/>
    <g id="sheet"><path d="M58 338h330l8 6H50z" fill="#fff" stroke="#8b979f"/></g>
    <g id="lift"><path d="M240-62h230v24H240z" fill="#333b41"/><path d="M240-62h230v7H240z" fill="#515c64"/><rect x="436" y="-74" width="52" height="48" rx="5" fill="#2b3237"/><g id="tiltg"><path d="M212-46h84v34h-84z" fill="#21272b"/><g id="screws"></g><path d="M130-12h248l12 12H118z" fill="#e6eaec"/><path d="M254-12h124l12 12H254z" fill="#b9c2c8"/></g></g>
    <g id="hand"></g>`;
  const draw = () => {
    $('lift').setAttribute('transform', `translate(0 ${s.y})`); $('tiltg').setAttribute('transform', `rotate(${s.tilt} 254 -26)`);
    $('screws').innerHTML = [222, 242, 266, 286].map(x => `<g transform="translate(${x} ${s.loose ? -52 : -47})"><rect x="-3" y="0" width="6" height="${s.loose ? 9 : 4}" fill="#8b959c"/><circle r="6.500" fill="${s.loose ? '#e0162f' : '#c3ccd2'}"/><path d="M-3 0h6" stroke="#333" stroke-width="2" transform="rotate(${s.loose ? 60 : 0})"/></g>`).join('');
    $('sheet').setAttribute('visibility', s.paper ? 'visible' : 'hidden'); $('sheet').setAttribute('transform', `translate(${s.px} 0)`);
    $('touch').innerHTML = PAGES[s.page](); const want = next(), no = STEPS.findIndex(x => x[0] === want);
    document.querySelectorAll('#level [data-a]').forEach(b => b.classList.toggle('hint', hints && !s.done && !busy && b.dataset.a === want));
    $('todo').innerHTML = s.done ? '<b>Level.</b> You only repeat this after you move the printer, take off the plate for repair, or see parts come loose.' : hints ? `<b>Step ${no + 1} of ${STEPS.length}.</b> ${STEPS[no][1]}` : `<b>${no} of ${STEPS.length} steps done.</b> What comes next?`;
    $('lmsg').textContent = s.msg; $('lmsg').className = s.bad ? 'bad' : ''; $('again').hidden = !s.done;
  };
  const move = (k, to, ms) => { const a = s[k]; return pause(ms, t => { s[k] = a + (to - a) * ease(t); $('lift').setAttribute('transform', `translate(0 ${s.y})`); $('tiltg').setAttribute('transform', `rotate(${s.tilt} 254 -26)`); $('sheet').setAttribute('transform', `translate(${s.px} 0)`); }); };
  const DO = {
    loosen: async () => { s.loose = true; s.msg = 'The plate can tilt now.'; draw(); await move('tilt', 5, 250); },
    paper: async () => { s.paper = true; s.px = -260; draw(); await move('px', 0, 450); s.msg = ''; },
    tools: async () => { s.page = 'tools'; }, movez: async () => { s.page = 'movez'; },
    home: async () => { s.msg = 'Coming down. Keep your fingers away.'; draw(); await move('y', 330, 1600); await move('tilt', 1.2, 300); s.home = true; s.msg = 'It touches the paper on one side only.'; },
    tighten: async () => { await move('tilt', 0, 350); await move('y', 337, 200); s.loose = false; s.flat = true; s.msg = 'The plate lies flat on the paper.'; },
    pull: async () => { await move('px', -7, 220); await move('px', 0, 220); s.pulled = true; s.msg = 'It hardly moves. The plate is level.'; },
    zero: async () => { s.page = 'ask'; s.msg = ''; }, enter: async () => { s.page = 'movez'; draw(); await move('y', 150, 1300); s.paper = false; s.done = true; s.msg = 'Next: run the exposure test below, then fit the vat.'; },
  };
  async function act(a) {
    if (busy) return; s.bad = false; if (s.done) return;
    if (a === 'back') { s.page = { ask: 'movez', movez: 'tools', tools: 'menu' }[s.page] || 'menu'; s.msg = ''; return draw(); }
    if (CAN[a]?.()) { s.msg = ''; busy = true; draw(); await DO[a](); busy = false; return draw(); }
    s.bad = true; s.msg = WRONG[a]?.() || 'That is not needed for levelling.'; draw();
  }
  $('level').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
  $('again').addEventListener('click', () => { s = { ...START }; hints = false; draw(); }); $('hints').addEventListener('click', () => { s = { ...START }; hints = true; draw(); });
  draw();
}

/* ---------- 3. resin settings ---------- */
/* Anycubic's own table for the Photon Mono 4, copied on 1 January 2027.
   [name, layer mm, exposure s, light off s, bottom exposure s, bottom layers]. Lift is 6 mm at 4 mm/s and retract 4 mm/s for all. */
const RESINS = [
  ['Standard Resin', .05, 2.8, 1, 30, 5], ['Standard Resin V2', .05, 2.8, 1, 30, 5], ['16K Standard Resin, orange red', .05, 2.5, .5, 60, 8], ['16K Standard Resin, other colours', .05, 2.5, .5, 45, 5],
  ['Water-Wash Resin 2.0', .05, 2.8, 1, 30, 5], ['Water-Wash ABS-Like Resin 3.0', .05, 2.8, 1, 30, 5], ['ABS-Like Resin 2.0', .05, 2.8, 1, 32, 5], ['ABS-Like Resin 3.0', .05, 2.8, 1, 30, 5], ['ABS-Like Resin Pro 2', .05, 2.8, 1, 30, 5],
  ['Tough Resin 2.0', .05, 2.8, 1, 30, 5], ['Tough Resin Ultra', .05, 2.8, 1, 30, 5], ['Plant-Based Resin 2.0', .05, 2.8, 1, 30, 5], ['14K Texture Resin', .05, 2.8, 1, 30, 5], ['DLP Craftsman Resin', .05, 2.8, 1, 30, 5], ['BJD Wear-Resistant Resin', .05, 2.5, .5, 35, 5],
  ['High Speed Resin 2.0', .1, 2.2, 1, 30, 5], ['High Clear Resin', .05, 4.5, 1, 30, 5]];
{
  $('r-name').innerHTML = RESINS.map((r, i) => `<option value="${i}">${esc(r[0])}</option>`).join(''); $('r-name').value = keep.get('resin', 0);
  const show = () => {
    const [name, layer, exp, off, bexp, bl] = RESINS[+$('r-name').value] || RESINS[0], t = +$('r-t').value, h = +$('r-h').value, cold = t < 20, e = cold ? +(exp * 1.3).toFixed(1) : exp, lift = cold ? 2.8 : 4, n = Math.round(h / layer), move = 6 / lift + 6 / 4, secs = bl * (bexp + off + move) + (n - bl) * (e + off + move);
    keep.set('resin', +$('r-name').value); $('r-to').textContent = t + ' °C'; $('r-ho').textContent = h + ' mm';
    $('r-out').innerHTML = [['Layer Thickness', layer + ' mm'], ['Normal Exposure Time', e + ' s', cold], ['Off Time', off + ' s'], ['Bottom Exposure Time', bexp + ' s'], ['Bottom Layers', bl], ['Z Lift Distance', '6 mm'], ['Z Lift Speed', lift + ' mm/s', cold], ['Z Retract Speed', '4 mm/s'], ['Anti-alias', 1]].map(([k, v, c]) => `<tr${c ? ' class="ch"' : ''}><td>${k}</td><td><b>${v}</b>${c ? ' changed for the cold' : ''}</td></tr>`).join('');
    $('r-time').textContent = `About ${hhmm(secs)}`; $('r-layers').textContent = `${n.toLocaleString('en-US')} layers. One part or a full plate, the time is the same.`;
    $('r-cold').textContent = cold ? 'Below 20 °C resin is thick and hardens slowly. Anycubic says to expose 30% longer and lift 30% slower. Warming the room to 20 to 25 °C works better.' : '';
  };
  ['r-name', 'r-t', 'r-h'].forEach(i => $(i).addEventListener('input', show)); show();
  $('r-all').innerHTML = RESINS.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${r[1]} mm</td><td>${r[2]} s</td><td>${r[3]} s</td><td>${r[4]} s</td><td>${r[5]}</td></tr>`).join('');

  let best = 0; const test = () => { const a = +$('t-first').value || 0; $('t-o').textContent = a.toFixed(2) + ' s'; $('t-grid').innerHTML = Array.from({ length: 8 }, (_, i) => `<button type="button" data-n="${i}" aria-pressed="${best === i + 1}"><small>Piece ${i + 1}</small>${(a + i * .25).toFixed(2)} s</button>`).join(''); $('t-out').textContent = best ? `Set Normal Exposure Time to ${(a + (best - 1) * .25).toFixed(2)} s for this resin, and write it in our settings list.` : 'Tap the piece that came out best.'; };
  $('t-first').addEventListener('input', test); $('t-grid').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { best = +b.dataset.n + 1; test(); } }); test();
}
