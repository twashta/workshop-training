/* The picture at the top of the A1 page: tap a spool and the AMS changes colour. */
{
  const NS = 'http://www.w3.org/2000/svg', svg = $('ams'), G_PER_CHANGE = 83 / 153;  /* Bambu Lab's own example: 153 changes flushed 83 g */
  const COL = [['red', '#ff4b3e'], ['yellow', '#ffd21f'], ['blue', '#2f8dff'], ['white', '#f6f8f9']];
  const SPOOL = [[566, 236], [566, 382], [700, 382], [700, 236]];  /* slots 1 and 2 sit next to the printer, 2 and 3 are the lower ones */
  const PLATE = 490, LH = 5, MAX = 30, HOME = 240, PURGE = 62;
  const width = i => 96 + 34 * Math.sin(i / MAX * 4.3 + 0.5) - i * 0.7;
  const start = () => ({ x: HOME, layers: [0, 0, 0, 0, 0, 1, 1, 1, 1, 1], slot: 1, fed: [46, 100, 46, 46], changes: 1, blobs: [0], lift: 10, busy: false });
  let s = start(), run = 0;

  svg.innerHTML = `
    <path d="M0 560h760v40H0z" fill="#075a2c"/>
    <path d="M20 560h500v12H20zM520 560h236v12H520z" fill="#00000030"/>
    <rect x="98" y="104" width="342" height="36" rx="12" fill="#f4f6f7"/><path d="M98 126h342v2a12 12 0 0 1-12 12H110a12 12 0 0 1-12-12z" fill="#ccd4d9"/>
    <path d="M104 128h38v384h-38zM396 128h38v384h-38z" fill="#edf0f2"/><path d="M128 140h14v372h-14zM420 140h14v372h-14z" fill="#c6ced3"/>
    <g id="tubes"></g>
    <g id="rail"><rect x="74" y="0" width="384" height="20" rx="5" fill="#39444b"/><path d="M78 4h376" stroke="#73828b" stroke-width="3"/>
      <rect x="434" y="-26" width="50" height="78" rx="7" fill="#e6eaec"/><path d="M466-26h11a7 7 0 0 1 7 7v64a7 7 0 0 1-7 7h-11z" fill="#bcc6cc"/><path d="M444-12h14M444-4h14M444 4h14" stroke="#9aa6ad" stroke-width="3"/>
      <rect x="44" y="-6" width="34" height="34" rx="5" fill="#2a3338"/><path d="M46 28h9v60h-9z" fill="#5d6b73"/><path d="M40 86h46v7H40z" fill="#b9c4ca"/></g>
    <g id="part"></g>
    <rect x="130" y="${PLATE}" width="278" height="9" rx="2" fill="#a77a38"/><path d="M130 ${PLATE}h278v3H130z" fill="#d1a255"/><rect x="140" y="${PLATE + 9}" width="258" height="11" fill="#66757e"/>
    <rect x="92" y="510" width="360" height="50" rx="11" fill="#eaeef0"/><path d="M92 536h360v13a11 11 0 0 1-11 11H103a11 11 0 0 1-11-11z" fill="#bcc6cc"/>
    <rect x="358" y="492" width="82" height="54" rx="7" fill="#20282c"/><rect x="365" y="499" width="68" height="40" rx="3" fill="#0fae52"/><path d="M373 509h34M373 519h48M373 529h22" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <path d="M10 514h70l-6 46H16z" fill="#8f6b3a"/><path d="M10 514h70l-1 9H11z" fill="#6d4f27"/><path d="M50 523h29l-5 37H50z" fill="#00000022"/><g id="blobs"></g>
    <g id="head"><path d="M-36-100h72l4 10v82l-12 14h-56l-12-14v-82z" fill="#f8fafb"/><path d="M14-100h22l4 10v82l-12 14H14z" fill="#ced6da"/><rect x="-26" y="-60" width="52" height="46" rx="6" fill="#2a3338"/><circle cy="-37" r="15" fill="#4d5c64"/><circle cy="-37" r="5" fill="#8c9aa2"/><rect x="-22" y="-116" width="44" height="18" rx="5" fill="#39444b"/><path d="M-9 6H9L3 18h-6z" fill="#c99a45"/></g>
    <path d="M619 190h28v330h44l16 40H559l16-40h44z" fill="#eceff1"/><path d="M633 190h14v330h44l16 40h-74z" fill="#c6ced3"/>
    ${SPOOL.map(([x, y], i) => `<g class="spool" data-s="${i}"><circle cx="${x}" cy="${y}" r="62" fill="#20282c"/><circle cx="${x}" cy="${y}" r="54" fill="${COL[i][1]}"/><path d="M${x} ${y - 54}a54 54 0 0 1 0 108z" fill="#0000001c"/><circle cx="${x}" cy="${y}" r="42" fill="none" stroke="#00000018" stroke-width="2"/><circle cx="${x}" cy="${y}" r="27" fill="#e7ecee"/><g class="turn" style="transform-origin:${x}px ${y}px"><path d="M${x - 27} ${y}h54M${x} ${y - 27}v54" stroke="#b6c1c7" stroke-width="5"/></g><circle cx="${x}" cy="${y}" r="16" fill="#20282c"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">${i + 1}</text></g>`).join('')}`;

  const tubes = $('tubes'); tubes.innerHTML = SPOOL.map((_, i) => `<path class="t" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="9"/><path class="f" pathLength="100" fill="none" stroke="${COL[i][1]}" stroke-width="4.5"/>`).join('');
  const T = tubes.querySelectorAll('.t'), F = tubes.querySelectorAll('.f');
  function draw() {
    const top = PLATE - s.lift * LH - 18;                          /* nozzle height follows the part */
    $('head').setAttribute('transform', `translate(${s.x} ${top})`); $('rail').setAttribute('transform', `translate(0 ${top - 66})`);
    SPOOL.forEach(([x, y], i) => { const ex = s.x - 13.5 + i * 9, d = `M${x} ${y - 58}C${x} ${y - 190 + i * 4} ${560 - i * 8} ${16 + i * 9} ${470} ${34 + i * 8}S${ex} ${52 + i * 6} ${ex} ${top - 114}`;
      T[i].setAttribute('d', d); F[i].setAttribute('d', d); F[i].setAttribute('stroke-dasharray', `${s.fed[i]} 200`); });
    $('part').innerHTML = s.layers.map((c, i) => `<rect x="${270 - width(i) / 2}" y="${PLATE - (i + 1) * LH}" width="${width(i)}" height="${LH + .6}" rx="2" fill="${COL[c][1]}"/>`).join('') + (s.layers.length ? `<path d="M${s.layers.map((_, i) => `${270 + width(i) / 2} ${PLATE - i * LH}`).join('L')}L${270 + width(s.layers.length - 1) * .18} ${PLATE - s.layers.length * LH}L${270 + width(0) * .18} ${PLATE}z" fill="#0000001f"/>` : '');
    $('blobs').innerHTML = s.blobs.slice(-16).map((c, i) => `<circle cx="${22 + i % 5 * 12 + (i / 5 | 0) % 2 * 5}" cy="${512 - (i / 5 | 0) * 9}" r="7" fill="${COL[c][1]}" stroke="#00000022"/>`).join('');
    svg.querySelectorAll('.spool').forEach((g, i) => g.classList.toggle('on', i === s.slot));
    document.querySelectorAll('#pick button').forEach((b, i) => b.setAttribute('aria-pressed', i === s.slot));
    $('count').textContent = `${s.changes} colour change${s.changes === 1 ? '' : 's'}, about ${(s.changes * G_PER_CHANGE).toFixed(1)} g of waste`;
  }
  const say = t => $('say').textContent = t;
  const tween = (ms, fn) => new Promise(done => { const id = run; if (calm.matches) { fn(1); draw(); return done(); } const t0 = performance.now(); const f = t => { if (id !== run) return; const k = Math.min(1, Math.max(0, (t - t0) / ms)); fn(k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2); draw(); k < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); });
  const go = (k, to, ms) => { const a = s[k]; return tween(ms, t => s[k] = a + (to - a) * t); };
  const feed = (i, to, ms) => { const a = s.fed[i]; return tween(ms, t => s.fed[i] = a + (to - a) * t); };

  async function use(i) {
    if (s.busy) return;
    if (s.layers.length >= MAX) { run++; s = start(); }
    s.busy = true; const old = s.slot, [name] = COL[i];
    if (i !== old) {
      say(`It cuts the ${COL[old][0]} filament inside the toolhead.`); await go('x', PURGE, 500);
      say(`The AMS pulls ${COL[old][0]} back out of the way.`); await feed(old, 46, 700);
      s.slot = i; say(`The AMS pushes ${name} up to the toolhead.`); await feed(i, 100, 900);
      say(`It pushes out the last of the ${COL[old][0]}. This is the waste.`); s.blobs.push(old); await tween(700, () => {});
      s.blobs.push(i); s.changes++; await tween(300, () => {});
      say(`Now it prints in ${name}.`);
    } else say(`Same colour again, so there is nothing to change and no waste.`);
    await go('x', HOME + 70, 350);
    for (let n = 0; n < 5; n++) { s.layers.push(i); s.lift = s.layers.length; await go('x', n % 2 ? 320 : 220, 190); }
    await go('x', HOME, 200); s.busy = false;
    say(s.layers.length >= MAX ? 'Finished. Tap any spool to start a new part.' : `Done. Tap another spool, or ${name} again.`); draw();
  }
  $('pick').innerHTML = COL.map(([n, c], i) => `<button type="button" aria-pressed="false" data-s="${i}"><i style="background:${c}"></i>${i + 1} ${n[0].toUpperCase() + n.slice(1)}</button>`).join('');
  $('pick').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) use(+b.dataset.s); });
  svg.addEventListener('click', e => { const g = e.target.closest('.spool'); if (g) use(+g.dataset.s); });
  draw();
}

/* the switch between AMS lite and box AMS changes the steps and tables below it */
{
  const set = k => { document.body.dataset.ams = k; keep.set('ams', k); document.querySelectorAll('#which button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); };
  $('which').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) set(b.dataset.k); });
  set(keep.get('ams', 'lite') === 'box' ? 'box' : 'lite');
}
